import React, { Component } from "react";
import {
  Text,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  BackHandler,
  Alert,
  TextInput,
  ImageBackground,
} from "react-native";
import {
  Colors,
  mobileH,
  mobileW,
  localimag,
  Lang_chg,
  config,
  Font,
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { FlatList } from "react-native-gesture-handler";
import LinearGradient from "react-native-linear-gradient";

export default class VideoCall1 extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  componentDidMount() {
    callStatus = 1;
  }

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
        <View style={{ width: mobileW, alignSelf: "center" }}>
          <ImageBackground
            source={localimag.Boy2}
            style={{ width: mobileW, height: mobileH }}
          >
            <View
              style={{
                alignSelf: "flex-end",
                alignItems: "flex-end",
                marginTop: (mobileH * 2) / 100,
                marginRight: (mobileW * 4) / 100,
              }}
            >
              <Image
                source={localimag.Boy2}
                style={{
                  width: (mobileW * 30) / 100,
                  height: (mobileW * 40) / 100,
                }}
              ></Image>
            </View>
            {/* ==================for text view=========== */}
            <View
              style={{
                width: mobileW,
                alignSelf: "center",
                marginTop: (mobileH * 50) / 100,
                alignItems: "center",
              }}
            >
              <Text
                // numberOfLines={2}
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 5.5) / 100,
                  fontFamily: Font.FontSemiBold,
                }}
              >
                {Lang_chg.Atlético_Madrid[config.language]}
              </Text>
              <Text
                // numberOfLines={2}
                style={{
                  color: Colors.whiteColor,
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  marginBottom: (mobileW * 4) / 100,
                }}
              >
                {"00:10:17"}
              </Text>
              <View
                style={{
                  marginTop: (mobileH * 3) / 100,
                  width: (mobileW * 60) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Image
                  source={localimag.MikeOff}
                  style={{
                    marginTop: (mobileH * 1) / 100,
                    width: (mobileW * 16) / 100,
                    height: (mobileW * 16) / 100,
                  }}
                ></Image>
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() =>
                    this.props.navigation.navigate("ProposalDetails")
                  }
                >
                  <Image
                    source={localimag.cutCall}
                    style={{
                      width: (mobileW * 19) / 100,
                      height: (mobileW * 19) / 100,
                    }}
                  ></Image>
                </TouchableOpacity>
                <Image
                  source={localimag.VideoOff}
                  style={{
                    marginTop: (mobileH * 1) / 100,
                    width: (mobileW * 16) / 100,
                    height: (mobileW * 16) / 100,
                  }}
                ></Image>
              </View>
            </View>
          </ImageBackground>
        </View>
      </SafeAreaView>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: Colors.theme_color,
  },
});
