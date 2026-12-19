import React,{useRef,useState,useEffect} from 'react';
import {View,StyleSheet,StatusBar,BackHandler} from 'react-native';
import {WebView} from 'react-native-webview';
import GAME_HTML from './gameHtml';
export default function App(){
 const webRef=useRef(null);const[canGoBack,setCanGoBack]=useState(false);
 useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{
   if(canGoBack&&webRef.current){webRef.current.goBack()}else{BackHandler.exitApp()}return true});
  return()=>sub.remove()},[canGoBack]);
 return(<View style={styles.root}><StatusBar hidden/>
  <WebView ref={webRef} source={{html:GAME_HTML,baseUrl:'https://xiang97417.github.io/snowline-rts/'}}
   style={styles.web} javaScriptEnabled domStorageEnabled cacheEnabled
   androidLayerType="hardware" textZoom={100} originWhitelist={['*']}
   onNavigationStateChange={s=>setCanGoBack(s.canGoBack)}/>
 </View>)}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:'#16202b'},web:{flex:1,backgroundColor:'#16202b'}});
