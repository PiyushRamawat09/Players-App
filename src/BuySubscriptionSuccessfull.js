import React, { Component } from "react";
import {
  Text,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
  BackHandler,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  TextInput,
  Keyboard,
  FlatList,
} from "react-native";
import {
  Colors,
  mobileH,
  consolepro,
  mobileW,
  localimag,
  Lang_chg,
  config,
  Font,
} from "./Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LinearGradient from "react-native-linear-gradient";
import { Modal } from "react-native-paper";

export default class BuySubscriptionSuccessfull extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      pagenev: this.props.route.params.pagenev,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  componentDidMount() {
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
  }

  handleBackPress = () => {
    return true;
  };

  render() {
    return (
      <View style={styles.container}>
        <ImageBackground
          blurRadius={6}
          style={styles.logo}
          source={localimag.splash}
        >
          <View
            style={{
              alignItems: "center",
              marginTop: (mobileH * 4.5) / 100,
              width: (mobileW * 62) / 100,
              justifyContent: "center",
              alignSelf: "center",
              marginTop: (mobileH * 40) / 100,
            }}
          >
            <Image
              source={localimag.RoundCheck}
              style={{
                height: (mobileW * 30) / 100,
                width: (mobileW * 30) / 100,
              }}
            />
            <Text
              style={{
                color: Colors.whiteColor,
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontSemiBold,
                marginTop: (mobileH * 1.2) / 100,
                textAlign: "center",
              }}
            >
              {Lang_chg.SuccesfullyBuySubscription[config.language]}
            </Text>

            {/* ----------button---------- */}
            <View
              style={{
                alignItems: "center",
                alignSelf: "center",
                marginTop: (mobileH * 2) / 100,
              }}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  this.state.pagenev == 0
                    ? this.props.navigation.navigate(
                        "SignupProfileCreateSuccessfull"
                      )
                    : this.props.navigation.goBack();
                }}
              >
                <LinearGradient
                  style={styles.LinearButton}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text style={styles.Buttontxt}>
                    {Lang_chg.Done[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: mobileW,
    height: mobileH,
  },
  LinearButton: {
    width: (mobileW * 25) / 100,
    paddingVertical: (mobileH * 1) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4.3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
});
