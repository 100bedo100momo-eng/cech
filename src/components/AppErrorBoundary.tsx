import React from 'react';
import {Pressable, Text, View} from 'react-native';
import {router} from 'expo-router';

export class AppErrorBoundary extends React.Component<React.PropsWithChildren, {failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  componentDidCatch(error:Error){console.error('CineCheck screen error:',error);}
  render(){
    if(this.state.failed)return <View style={{flex:1,backgroundColor:'#090b12',alignItems:'center',justifyContent:'center',padding:28}}><Text style={{color:'#fff',fontSize:22,fontWeight:'900',textAlign:'center'}}>حصلت مشكلة أثناء فتح الصفحة</Text><Text style={{color:'#a6a7b2',fontSize:14,textAlign:'center',lineHeight:22,marginTop:12}}>ما تقلقش، التطبيق لسه شغال. ارجع للرئيسية وحاول تاني.</Text><Pressable accessibilityRole="button" onPress={()=>{this.setState({failed:false});router.replace('/(tabs)/home')}} style={{backgroundColor:'#7655c7',paddingHorizontal:24,paddingVertical:13,borderRadius:14,marginTop:22}}><Text style={{color:'#fff',fontWeight:'800'}}>العودة للرئيسية</Text></Pressable></View>;
    return this.props.children;
  }
}
