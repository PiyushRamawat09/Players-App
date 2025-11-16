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
  mobileW,
  localimag,
  Lang_chg,
  config,
  Font,
} from "./Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LinearGradient from "react-native-linear-gradient";
import { Modal } from "react-native-paper";

export default class SignupProfileCreateSuccessfull extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentDidMount() {
    setTimeout(() => {
      this.props.navigation.navigate("PlayerHome");
    }, 2000);
  }

  render() {
    return (
      <View style={styles.container}>
        <View style={{ flexDirection: "row", justifyContent: "center" }}>
          <ImageBackground style={styles.logo} source={localimag.successScreen}>
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                width: mobileW,
                paddingBottom: (mobileH * 2) / 100,
              }}
              keyboardShouldPersistTaps="handled"
            >
              <View
                style={{
                  width: (mobileW * 80) / 100,
                  alignSelf: "center",
                  marginTop: (mobileH * 55) / 100,
                  alignItems: "center",
                }}
              >
                <Image
                  source={localimag.RoundCheck}
                  style={{
                    height: (mobileW * 20) / 100,
                    width: (mobileW * 20) / 100,
                  }}
                />
                {/* <Text style={{
                                    color: Colors.whiteColor,
                                    fontSize: mobileW * 6 / 100,
                                    fontFamily: Font.FontSemiBold,
                                    marginTop: mobileH * 3 / 100
                                }}>{Lang_chg.Success[config.language]}
                                </Text> */}

                <Text
                  style={{
                    color: Colors.whiteColor,
                    fontSize: (mobileW * 5) / 100,
                    fontFamily: Font.FontSemiBold,
                    marginTop: (mobileH * 1.2) / 100,
                    textAlign: "center",
                  }}
                >
                  {Lang_chg.ProfileCreatedSuccessfully[config.language]}
                </Text>
              </View>
            </KeyboardAwareScrollView>
          </ImageBackground>
        </View>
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
});
