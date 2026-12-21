import React, {useState} from 'react';
import {
  SafeAreaView, View, Text, TouchableOpacity,
  ScrollView, StyleSheet, StatusBar
} from 'react-native';

const C = {
  bg:'#050817', panel:'#0B1026',
  blue:'#00BFFF', purple:'#7900FF',
  gold:'#FFC928', white:'#FFFFFF',
  muted:'#B8C4E0'
};

const services = [
  ['Wallet','Multi-currency wallet','▣'],
  ['Mining','Crypto mining centre','⛏'],
  ['Crypto','BTC, AVAX, ETH and more','₿'],
  ['Trading','Trading learning centre','⌁'],
  ['Exchange','Global currency exchange','⇄'],
  ['Creator Payments','Creator payout tracking','◎'],
  ['Business','Business financial tools','▤'],
  ['Admin','Administration and security','⚙']
];

export default function App() {
  const [page,setPage] = useState('Home');
  const [account,setAccount] = useState('Personal');

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg}/>
      <View style={s.header}>
        <Text style={s.logo}>S</Text>
        <View>
          <Text style={s.brand}>SYFRAM GLOBAL</Text>
          <Text style={s.small}>Your Global Financial Partner</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.small}>ACCOUNT TYPE</Text>
        <View style={s.row}>
          {['Personal','Business'].map(x=>(
            <TouchableOpacity key={x}
              style={[s.account,{backgroundColor:account===x?C.blue:C.panel}]}
              onPress={()=>setAccount(x)}>
              <Text style={{color:account===x?C.bg:C.white,fontWeight:'bold'}}>{x}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={s.balance}>
          <Text style={s.small}>WALLET BALANCE</Text>
          <Text style={s.amount}>DEMO PREVIEW</Text>
          <Text style={s.small}>No real money or transactions</Text>
        </View>

        <Text style={s.heading}>{page==='Home'?'Main Dashboard':page}</Text>

        {page==='Home' ? (
          <View style={s.grid}>
            {services.map(item=>(
              <TouchableOpacity key={item[0]} style={s.tile}
                onPress={()=>setPage(item[0])}>
                <Text style={s.symbol}>{item[2]}</Text>
                <Text style={s.tileTitle}>{item[0]}</Text>
                <Text style={s.small}>{item[1]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={s.balance}>
            <Text style={s.tileTitle}>{page}</Text>
            <Text style={s.small}>
              {page==='Mining'
                ? 'Mining education and simulator.'
                : page==='Crypto'
                ? 'Bitcoin, Avalanche, Ethereum, USDT, Solana and Litecoin.'
                : page==='Trading'
                ? 'Market information and trading simulator.'
                : page==='Exchange'
                ? 'Worldwide currency conversion.'
                : page==='Creator Payments'
                ? 'Facebook, Instagram, YouTube, TikTok and X payout tracking.'
                : 'SYFRAM GLOBAL '+page+' services.'}
            </Text>
            <Text style={s.warning}>
              Preview only. Real financial transactions are not enabled.
            </Text>
            <TouchableOpacity style={s.back} onPress={()=>setPage('Home')}>
              <Text style={{color:C.white}}>Back to Home</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s=StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg},
  header:{flexDirection:'row',alignItems:'center',padding:18},
  logo:{fontSize:38,fontWeight:'900',color:C.blue,marginRight:14},
  brand:{fontSize:17,fontWeight:'900',color:C.white},
  small:{fontSize:11,color:C.muted,marginTop:5},
  content:{padding:16},
  row:{flexDirection:'row',gap:10,marginVertical:12},
  account:{flex:1,padding:14,borderRadius:10,alignItems:'center'},
  balance:{backgroundColor:C.panel,padding:18,borderRadius:15,marginVertical:15},
  amount:{fontSize:22,color:C.white,fontWeight:'bold',marginVertical:12},
  heading:{fontSize:22,fontWeight:'bold',color:C.white,marginVertical:15},
  grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'},
  tile:{width:'48%',backgroundColor:C.panel,padding:14,borderRadius:14,marginBottom:12,minHeight:120},
  symbol:{fontSize:28,color:C.blue},
  tileTitle:{fontSize:14,fontWeight:'bold',color:C.white,marginTop:10},
  warning:{color:C.gold,fontSize:12,marginTop:18},
  back:{backgroundColor:C.blue,padding:13,borderRadius:10,alignItems:'center',marginTop:20}
});
