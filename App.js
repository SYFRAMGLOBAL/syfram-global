
import React, { useState } from 'react';
import {
  SafeAreaView, View, Text, TouchableOpacity,
  ScrollView, StyleSheet, StatusBar, TextInput
} from 'react-native';

const C = {
  bg: '#050817',
  panel: '#0B1026',
  blue: '#00BFFF',
  purple: '#7900FF',
  pink: '#FF00B8',
  gold: '#FFC928',
  white: '#FFFFFF',
  muted: '#B8C4E0',
  border: '#202B4A'
};

const modules = [
  {name:'Global Wallet', desc:'Balance and transaction history', icon:'▣'},
  {name:'Send Money', desc:'Payment interface', icon:'↗'},
  {name:'Receive Money', desc:'Receiving payment interface', icon:'↙'},
  {name:'Request Money', desc:'Payment request interface', icon:'⇄'},
  {name:'Add Money', desc:'Funding options interface', icon:'+'},
  {name:'Currency Exchange', desc:'Worldwide currency information', icon:'⇄'},
  {name:'Crypto Centre', desc:'BTC, ETH, AVAX, USDT and more', icon:'₿'},
  {name:'Trading Centre', desc:'Market education and simulator', icon:'⌁'},
  {name:'Mining Centre', desc:'Mining education and simulator', icon:'⛏'},
  {name:'Creator Payments', desc:'Creator payout tracking', icon:'◎'},
  {name:'Business Centre', desc:'Invoices and business tools', icon:'▤'},
  {name:'Payment Methods', desc:'Cards and payment options', icon:'▣'},
  {name:'AI Assistant', desc:'SYFRAM intelligent assistant', icon:'✦'},
  {name:'Customer Support', desc:'Complaints and support tickets', icon:'?'},
  {name:'Security Centre', desc:'Account protection and alerts', icon:'⚿'},
  {name:'Notifications', desc:'Account notifications', icon:'♢'},
  {name:'Reward Sharing', desc:'Reward information and history', icon:'★'},
  {name:'Admin Dashboard', desc:'Private administration', icon:'⚙'},
  {name:'AdMob Management', desc:'Advertising management', icon:'▧'},
  {name:'Settings', desc:'Language and preferences', icon:'☰'}
];

export default function App() {
  const [page, setPage] = useState('Welcome');
  const [account, setAccount] = useState('Personal');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [language, setLanguage] = useState('English');

  const go = name => setPage(name);

  const button = (label, action, primary=false) => (
    <TouchableOpacity
      key={label}
      style={[s.button, primary && s.primary]}
      onPress={action}
    >
      <Text style={[s.buttonText, primary && s.primaryText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderHome = () => (
    <>
      <View style={s.hero}>
        <Text style={s.small}>WELCOME TO</Text>
        <Text style={s.heroTitle}>SYFRAM GLOBAL</Text>
        <Text style={s.small}>Your Global Financial Partner</Text>
        <View style={s.balance}>
          <Text style={s.small}>WALLET BALANCE</Text>
          <Text style={s.amount}>DEMO PREVIEW</Text>
          <Text style={s.small}>No real funds or transactions enabled</Text>
        </View>
      </View>

      <Text style={s.heading}>Financial Services</Text>
      <View style={s.grid}>
        {modules.map(item => (
          <TouchableOpacity
            key={item.name}
            style={s.tile}
            onPress={() => go(item.name)}
          >
            <Text style={s.symbol}>{item.icon}</Text>
            <Text style={s.tileTitle}>{item.name}</Text>
            <Text style={s.small}>{item.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  const renderLogin = () => (
    <View style={s.panel}>
      <Text style={s.heading}>Login</Text>
      <TextInput
        style={s.input}
        placeholder="Email address"
        placeholderTextColor={C.muted}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={s.input}
        placeholder="Password"
        placeholderTextColor={C.muted}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Text style={s.warning}>
        Login preview only. Secure authentication is not connected yet.
      </Text>
      {button('Continue to Preview', () => go('Home'), true)}
      {button('Back', () => go('Welcome'))}
    </View>
  );

  const renderRegister = () => (
    <View style={s.panel}>
      <Text style={s.heading}>Create Account</Text>
      <Text style={s.small}>Choose your account type</Text>
      <View style={s.row}>
        {['Personal','Business'].map(x => (
          <TouchableOpacity
            key={x}
            style={[s.account, account === x && s.selected]}
            onPress={() => setAccount(x)}
          >
            <Text style={s.buttonText}>{x}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={s.input}
        placeholder="Email address"
        placeholderTextColor={C.muted}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput
        style={s.input}
        placeholder="Create password"
        placeholderTextColor={C.muted}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Text style={s.warning}>
        Registration preview only. Email verification and secure account
        creation require backend integration.
      </Text>
      {button('Continue', () => go('Login'), true)}
      {button('Back', () => go('Welcome'))}
    </View>
  );

  const renderWelcome = () => (
    <View style={s.welcome}>
      <Text style={s.logo}>S</Text>
      <Text style={s.heroTitle}>SYFRAM GLOBAL</Text>
      <Text style={s.small}>Your Global Financial Partner</Text>
      <View style={s.spacer}/>
      {button('Login', () => go('Login'), true)}
      {button('Create Account', () => go('Register'))}
      {button('Explore Preview', () => go('Home'))}
      <Text style={s.warning}>
        Preview version. Real financial services are not active.
      </Text>
    </View>
  );

  const renderModule = () => {
    const descriptions = {
      'Global Wallet':'Wallet overview, demo balance and transaction history.',
      'Send Money':'Payment sending interface. Real transfers are disabled.',
      'Receive Money':'Receiving payment information and instructions.',
      'Request Money':'Create and track payment requests in preview mode.',
      'Add Money':'Supported funding methods will be connected through approved providers.',
      'Currency Exchange':'Worldwide currency information and exchange interface.',
      'Crypto Centre':'Cryptocurrency education and market information.',
      'Trading Centre':'Charts, portfolio tracking and trading simulator.',
      'Mining Centre':'Mining education and simulator.',
      'Creator Payments':'Track creator payout information from supported platforms.',
      'Business Centre':'Invoices, payment links and business reports.',
      'Payment Methods':'Payment method interface. No card details are stored here.',
      'AI Assistant':'AI support interface. AI service connection is pending.',
      'Customer Support':'Support tickets, complaints and assistance.',
      'Security Centre':'Security settings, authentication and account alerts.',
      'Notifications':'Account, service and security notifications.',
      'Reward Sharing':'Reward eligibility and history. No guaranteed earnings.',
      'Admin Dashboard':'Private administration interface. Server-side authorization is required.',
      'AdMob Management':'Advertising configuration and reporting. Not connected or active.',
      'Settings':'Language, preferences and application settings.'
    };

    return (
      <View style={s.panel}>
        <Text style={s.symbol}>✦</Text>
        <Text style={s.heading}>{page}</Text>
        <Text style={s.description}>
          {descriptions[page] || 'SYFRAM GLOBAL service.'}
        </Text>
        {page === 'Settings' && (
          <>
            <Text style={s.small}>Application language</Text>
            {['English','Hausa'].map(x => (
              <TouchableOpacity
                key={x}
                style={s.button}
                onPress={() => setLanguage(x)}
              >
                <Text style={s.buttonText}>
                  {x} {language === x ? '✓' : ''}
                </Text>
              </TouchableOpacity>
            ))}
          </>
        )}
        {page === 'Admin Dashboard' && (
          <Text style={s.warning}>
            Admin access must be verified securely by the server.
            Hiding this screen alone does not protect it.
          </Text>
        )}
        {page === 'AdMob Management' && (
          <Text style={s.warning}>
            STATUS: INACTIVE
          </Text>
        )}
        <Text style={s.warning}>
          PREVIEW ONLY — Real money movement and financial operations
          are not enabled.
        </Text>
        {button('Back to Dashboard', () => go('Home'), true)}
      </View>
    );
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg}/>
      <View style={s.header}>
        <TouchableOpacity onPress={() => go('Home')}>
          <Text style={s.logoSmall}>S</Text>
        </TouchableOpacity>
        <View style={{flex:1}}>
          <Text style={s.brand}>SYFRAM GLOBAL</Text>
          <Text style={s.small}>Watch. Create. Connect. Earn.</Text>
        </View>
        <TouchableOpacity onPress={() => go('Notifications')}>
          <Text style={s.symbol}>♢</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={s.content}>
        {page === 'Welcome' ? renderWelcome()
          : page === 'Login' ? renderLogin()
          : page === 'Register' ? renderRegister()
          : page === 'Home' ? renderHome()
          : renderModule()}
      </ScrollView>

      {page !== 'Welcome' && (
        <View style={s.nav}>
          {['Home','Global Wallet','Settings'].map(x => (
            <TouchableOpacity key={x} onPress={() => go(x)}>
              <Text style={s.navText}>{x}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg},
  header:{
    flexDirection:'row',alignItems:'center',
    padding:15,borderBottomWidth:1,borderColor:C.border
  },
  logo:{fontSize:76,fontWeight:'900',color:C.blue},
  logoSmall:{fontSize:32,fontWeight:'900',color:C.blue,marginRight:12},
  brand:{fontSize:16,fontWeight:'900',color:C.white},
  small:{fontSize:11,color:C.muted,marginTop:5},
  content:{padding:16,paddingBottom:30},
  welcome:{alignItems:'center',paddingTop:55},
  hero:{backgroundColor:C.panel,padding:18,borderRadius:16},
  heroTitle:{fontSize:25,fontWeight:'900',color:C.white,marginVertical:8},
  balance:{backgroundColor:C.bg,padding:16,borderRadius:12,marginTop:20},
  amount:{fontSize:21,fontWeight:'bold',color:C.white,marginVertical:10},
  heading:{fontSize:21,fontWeight:'bold',color:C.white,marginVertical:15},
  grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'},
  tile:{
    width:'48%',backgroundColor:C.panel,padding:13,
    borderRadius:13,marginBottom:12,minHeight:120
  },
  symbol:{fontSize:26,color:C.blue},
  tileTitle:{fontSize:13,fontWeight:'bold',color:C.white,marginTop:9},
  panel:{backgroundColor:C.panel,padding:18,borderRadius:15,marginTop:12},
  description:{fontSize:14,color:C.muted,lineHeight:23,marginVertical:12},
  input:{
    backgroundColor:C.bg,color:C.white,padding:14,
    borderRadius:10,marginVertical:8,borderWidth:1,borderColor:C.border
  },
  row:{flexDirection:'row',gap:10,marginVertical:12},
  account:{flex:1,padding:14,borderRadius:10,alignItems:'center',backgroundColor:C.bg},
  selected:{borderWidth:1,borderColor:C.blue,backgroundColor:'#102D48'},
  button:{
    padding:14,borderRadius:10,backgroundColor:C.bg,
    alignItems:'center',marginTop:12,borderWidth:1,borderColor:C.border
  },
  primary:{backgroundColor:C.blue,borderColor:C.blue},
  buttonText:{fontWeight:'bold',color:C.white},
  primaryText:{color:C.bg},
  warning:{fontSize:11,color:C.gold,marginTop:15,lineHeight:19},
  spacer:{height:35},
  nav:{
    flexDirection:'row',justifyContent:'space-around',
    padding:13,backgroundColor:C.panel,borderTopWidth:1,borderColor:C.border
  },
  navText:{fontSize:11,color:C.white,fontWeight:'bold'}
});
