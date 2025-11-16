import React, {Component} from 'react';
import {
  Text,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
  BackHandler,
  SafeAreaView,
  Alert,
  StatusBar,
} from 'react-native';
import {
  Colors,
  mobileH,
  consolepro,
  mobileW,
  localimag,
  Lang_chg,
  config,
  Font,
} from './Provider/utilslib/Utils';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

export default class SelectType extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {};
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  componentDidMount() {
    consolepro.consolelog('iam create password');
    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );
  }

  handleBackPress = () => {
    Alert.alert(
      Lang_chg.go_back_txt[config.language],
      Lang_chg.do_you_want_exit_txt[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => consolepro.consolelog('Cancel Pressed'),
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => BackHandler.exitApp(),
        },
      ],
      {
        cancelable: false,
      },
    ); // works best when the goBack is async
    return true;
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          backgroundColor={Colors.statusbarcolor}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />

        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            width: mobileW,
            paddingBottom: (mobileH * 12) / 100,
          }}
          keyboardShouldPersistTaps="handled">
          <View
            style={{
              alignSelf: 'center',
              alignItems: 'center',
              marginTop: (mobileH * 8) / 100,
            }}>
            <Text
              style={{
                color: Colors.black_color,
                fontSize: (mobileW * 6) / 100,
                fontFamily: Font.FontSemiBold,
              }}>
              {Lang_chg.WhoAreYou[config.language]}
            </Text>

            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('Login', {type: 1})}
              style={[styles.Touchable, {marginTop: (mobileH * 4) / 100}]}>
              <Image
                resizeMode="contain"
                source={localimag.PlayerType}
                style={styles.ImageStyle}></Image>
              <Text style={styles.TypeText}>
                {Lang_chg.SoccerPlayer[config.language]}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('Login', {type: 2})}
              style={styles.Touchable}>
              <Image
                resizeMode="contain"
                source={localimag.TeamCallType}
                style={styles.ImageStyle}></Image>
              <Text style={styles.TypeText}>
                {Lang_chg.TeamClub[config.language]}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('Login', {type: 3})}
              style={styles.Touchable}>
              <Image
                resizeMode="contain"
                source={localimag.RecruiterType}
                style={styles.ImageStyle}></Image>
              <Text style={styles.TypeText}>
                {Lang_chg.Recruiter[config.language]}
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.whiteColor,
  },
  ImageStyle: {
    height: (mobileW * 30) / 100,
    width: (mobileW * 62) / 100,
    marginBottom: (mobileH * 1.9) / 100,
  },
  TypeText: {
    color: Colors.black_color,
    fontSize: (mobileW * 3.6) / 100,
    fontFamily: Font.FontSemiBold,
  },
  Touchable: {
    alignItems: 'center',
    marginTop: (mobileH * 5) / 100,
    width: (mobileW * 56) / 100,
  },
});
