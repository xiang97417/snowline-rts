// Fixed release signing for GitHub Actions builds.
//
// The keystore itself and its passwords live ONLY in GitHub Actions
// secrets (KEYSTORE_BASE64 / KEYSTORE_PASSWORD / KEY_ALIAS / KEY_PASSWORD).
// The workflow decodes the keystore to $RUNNER_TEMP and exports:
//   RELEASE_KEYSTORE_PATH, RELEASE_KEYSTORE_PASSWORD,
//   RELEASE_KEY_ALIAS, RELEASE_KEY_PASSWORD
// This plugin injects a `release` signingConfig that reads those env vars
// at Gradle build time, and points buildTypes.release at it. When the env
// vars are absent (local dev), release falls back to the debug key so
// local builds keep working.
const { withAppBuildGradle } = require('@expo/config-plugins');

const MARKER = 'fixed-release-signing';

function withReleaseSigning(config) {
  return withAppBuildGradle(config, (cfg) => {
    let contents = cfg.modResults.contents;
    if (contents.includes(MARKER)) return cfg;

    const releaseConfig = [
      `        // ${MARKER}: env-driven, see app/plugins/withReleaseSigning.js`,
      '        release {',
      '            def ksPath = System.getenv("RELEASE_KEYSTORE_PATH")',
      '            if (ksPath) {',
      '                storeFile file(ksPath)',
      '                storePassword System.getenv("RELEASE_KEYSTORE_PASSWORD")',
      '                keyAlias System.getenv("RELEASE_KEY_ALIAS")',
      '                keyPassword System.getenv("RELEASE_KEY_PASSWORD")',
      '            }',
      '        }',
    ].join('\n');

    if (!contents.includes('signingConfigs {')) {
      throw new Error('[withReleaseSigning] signingConfigs block not found in app/build.gradle');
    }
    contents = contents.replace('signingConfigs {', `signingConfigs {\n${releaseConfig}`);

    // Point buildTypes.release at the release config when a keystore is
    // provided; keep debug fallback otherwise. The template has two
    // `signingConfig signingConfigs.debug` lines (debug + release);
    // only the second one (release) is replaced.
    const needle = 'signingConfig signingConfigs.debug';
    const first = contents.indexOf(needle);
    const second = contents.indexOf(needle, first + needle.length);
    if (second === -1) {
      throw new Error('[withReleaseSigning] release signingConfig line not found');
    }
    contents =
      contents.slice(0, second) +
      'signingConfig System.getenv("RELEASE_KEYSTORE_PATH") ? signingConfigs.release : signingConfigs.debug' +
      contents.slice(second + needle.length);

    cfg.modResults.contents = contents;
    return cfg;
  });
}

module.exports = withReleaseSigning;
