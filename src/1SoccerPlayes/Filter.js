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

export default class Filter extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      language: [
        {
          id: 0,
          country: "English",
          flag: localimag.English,
          status: true,
        },
        {
          id: 1,
          country: "Hindi",
          flag: localimag.English,
          status: false,
        },
        {
          id: 2,
          country: "Spanish",
          flag: localimag.Spanish,
          status: false,
        },
        {
          id: 3,
          country: "Arabic",
          flag: localimag.Arabic,
          status: false,
        },
        {
          id: 4,
          country: "Portuguese",
          flag: localimag.Portuguese,
          status: false,
        },
        {
          id: 5,
          country: "Chinese Mandarin",
          flag: localimag.ChineseMandarin,
          status: false,
        },
        {
          id: 6,
          country: "Russian",
          flag: localimag.Russia,
          status: false,
        },
      ],
    };
  }

  componentDidMount() {}

  render() {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.theme_color,
        }}
      >
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.statusbarcolor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />

          <View
            style={{
              backgroundColor: Colors.theme_color,
              height: (mobileH * 9) / 100,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              width: mobileW,
            }}
          >
            <TouchableOpacity
              style={{
                width: (mobileW * 8) / 100,
                height: (mobileW * 7) / 100,
                alignItems: "center",
                justifyContent: "center",
                left: (mobileW * 2) / 100,
              }}
              //onPress={() => this.props.navigation.navigate()}
            >
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                }}
                source={localimag.back}
              ></Image>
            </TouchableOpacity>

            <View
              style={{
                // width: mobileW * 85 / 100,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                  // paddingLeft: mobileW * 16 / 100
                }}
              >
                {Lang_chg.Filter_txt[config.language]}
              </Text>
            </View>
            <View></View>
          </View>

          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              height: mobileH,
              alignItems: "center",
              borderTopRightRadius: (mobileW * 2) / 100,
              borderTopLeftRadius: (mobileW * 2) / 100,
              backgroundColor: Colors.whiteColor,
            }}
            keyboardShouldPersistTaps="handled"
          >
            {/* =================country========= */}
            <Text
              style={{
                width: (mobileW * 90) / 100,

                fontSize: (mobileW * 4) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.black_color,
                marginTop: (mobileW * 6) / 100,
              }}
            >
              {Lang_chg.Country_txt[config.language]}
            </Text>
            <View
              style={{
                flexDirection: "row",
                width: (mobileW * 93) / 100,
                alignSelf: "center",
                justifyContent: "center",
                alignItems: "center",
                right: (mobileW * 2) / 100,
                paddingTop: (mobileH * 2) / 100,
              }}
            >
              <View style={{}}>
                <Image
                  style={{
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.Division}
                ></Image>
              </View>
              <Text
                style={{
                  width: (mobileW * 79) / 100,
                  color: Colors.Grey1,
                  // justifyContent: 'center',
                  paddingLeft: (mobileW * 1.5) / 100,
                  alignSelf: "center",
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  paddingVertical: (mobileW * 3.3) / 100,
                }}
              >
                {Lang_chg.SelectCountry_txt[config.language]}
              </Text>
              <Image
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 5) / 100,
                  resizeMode: "contain",
                }}
                source={localimag.RightArrow}
              ></Image>
            </View>
            <View style={styles.BottomLine}></View>
            {/* ===================city============== */}
            <Text
              style={{
                width: (mobileW * 90) / 100,

                fontSize: (mobileW * 4) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.black_color,
                marginTop: (mobileW * 6) / 100,
              }}
            >
              {Lang_chg.City_txt[config.language]}
            </Text>
            <View
              style={{
                flexDirection: "row",
                width: (mobileW * 93) / 100,
                alignSelf: "center",
                justifyContent: "center",
                alignItems: "center",
                right: (mobileW * 2) / 100,
                paddingTop: (mobileH * 2) / 100,
              }}
            >
              <View style={{}}>
                <Image
                  style={{
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.Division}
                ></Image>
              </View>
              <Text
                style={{
                  width: (mobileW * 79) / 100,
                  color: Colors.Grey1,
                  // justifyContent: 'center',
                  paddingLeft: (mobileW * 1.5) / 100,
                  alignSelf: "center",
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  paddingVertical: (mobileW * 3.3) / 100,
                }}
              >
                {Lang_chg.selectcity_txt[config.language]}
              </Text>
              <Image
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 5) / 100,
                  resizeMode: "contain",
                }}
                source={localimag.RightArrow}
              ></Image>
            </View>
            <View style={styles.BottomLine}></View>
            {/* ===================postion============== */}
            <Text
              style={{
                width: (mobileW * 90) / 100,

                fontSize: (mobileW * 4) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.black_color,
                marginTop: (mobileW * 6) / 100,
              }}
            >
              {Lang_chg.postion_txt[config.language]}
            </Text>
            <View
              style={{
                flexDirection: "row",
                width: (mobileW * 93) / 100,
                alignSelf: "center",
                justifyContent: "center",
                alignItems: "center",
                right: (mobileW * 2) / 100,
                paddingTop: (mobileH * 2) / 100,
              }}
            >
              <View style={{}}>
                <Image
                  style={{
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.SoccerPlayer}
                ></Image>
              </View>
              <Text
                style={{
                  width: (mobileW * 79) / 100,
                  color: Colors.Grey1,
                  // justifyContent: 'center',
                  paddingLeft: (mobileW * 1.5) / 100,
                  alignSelf: "center",
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  paddingVertical: (mobileW * 3.3) / 100,
                }}
              >
                {Lang_chg.select_position_txt[config.language]}
              </Text>
              <Image
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 5) / 100,
                  resizeMode: "contain",
                }}
                source={localimag.RightArrow}
              ></Image>
            </View>
            <View style={styles.BottomLine}></View>
            {/* =================Division========= */}
            <Text
              style={{
                width: (mobileW * 90) / 100,

                fontSize: (mobileW * 4) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.black_color,
                marginTop: (mobileW * 6) / 100,
              }}
            >
              {Lang_chg.Division[config.language]}
            </Text>
            <View
              style={{
                flexDirection: "row",
                width: (mobileW * 93) / 100,
                alignSelf: "center",
                justifyContent: "center",
                alignItems: "center",
                right: (mobileW * 2) / 100,
                paddingTop: (mobileH * 2) / 100,
              }}
            >
              <View style={{}}>
                <Image
                  style={{
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.Division}
                ></Image>
              </View>
              <Text
                style={{
                  width: (mobileW * 79) / 100,
                  color: Colors.Grey1,
                  // justifyContent: 'center',
                  paddingLeft: (mobileW * 1.5) / 100,
                  alignSelf: "center",
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  paddingVertical: (mobileW * 3.3) / 100,
                }}
              >
                {Lang_chg.SelectDivision[config.language]}
              </Text>
              <Image
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 5) / 100,
                  resizeMode: "contain",
                }}
                source={localimag.RightArrow}
              ></Image>
            </View>
            <View style={styles.BottomLine}></View>

            {/* =============TeamClub========= */}
            <Text
              style={{
                width: (mobileW * 90) / 100,

                fontSize: (mobileW * 4) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.black_color,
                marginTop: (mobileW * 6) / 100,
              }}
            >
              {Lang_chg.TeamClubName_txt[config.language]}
            </Text>
            <View
              style={{
                flexDirection: "row",
                width: (mobileW * 93) / 100,
                alignSelf: "center",
                justifyContent: "center",
                alignItems: "center",
                right: (mobileW * 2) / 100,
                paddingTop: (mobileH * 2) / 100,
              }}
            >
              <View style={{}}>
                <Image
                  style={{
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.Division}
                ></Image>
              </View>
              <Text
                style={{
                  width: (mobileW * 79) / 100,
                  color: Colors.Grey1,
                  // justifyContent: 'center',
                  paddingLeft: (mobileW * 1.5) / 100,
                  alignSelf: "center",
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  paddingVertical: (mobileW * 3.3) / 100,
                }}
              >
                {Lang_chg.selectTeamClub_txt[config.language]}
              </Text>
              <Image
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 5) / 100,
                  resizeMode: "contain",
                }}
                source={localimag.RightArrow}
              ></Image>
            </View>
            <View
              style={[styles.BottomLine, { marginBottom: (mobileW * 1) / 100 }]}
            ></View>
            {/* ----------button---------- */}
            <View
              style={{
                alignItems: "center",
                alignSelf: "center",
                marginTop:
                  config.device_type === "ios"
                    ? (mobileH * 6) / 100
                    : (mobileH * 5) / 100,
              }}
            >
              <TouchableOpacity
                s
                activeOpacity={0.7}
                // onPress={() => { this.props.navigation.navigate('') }}
              >
                <LinearGradient
                  style={styles.LinearButton}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text style={styles.Buttontxt}>
                    {" "}
                    {Lang_chg.SignIn[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 1.5) / 100,
    height: (mobileH * 5.7) / 100,
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 80) / 100,
    height: (mobileH * 5.7) / 100,
  },

  Image: {
    height: (mobileW * 35) / 100,
    width: (mobileW * 27) / 100,
    borderRadius: (mobileW * 1.5) / 100,
    marginRight: (mobileW * 2.2) / 100,
  },

  SearchIconStyle: {
    paddingHorizontal: (mobileW * 6) / 100,
    width: (mobileW * 6) / 100,
    height: (mobileW * 6) / 100,
  },
  SearchInput: {
    color: Colors.black_color,
    width: (mobileW * 75) / 100,
    fontSize: (mobileW * 3.75) / 100,
    fontFamily: Font.FontMedium,
  },
  SearchView: {
    marginTop: (mobileH * 3.5) / 100,
    // marginBottom: mobileH * 1.2 / 100,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: (mobileH * 6.5) / 100,
    borderRadius: (mobileW * 7) / 100,
    borderColor: Colors.Grey2,
    borderWidth: (mobileW * 0.1) / 100,
    backgroundColor: Colors.whiteColor,
  },
  BottomLine: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    borderBottomWidth: 0.4,
    borderBottomColor: Colors.black_color,
    marginTop: (mobileH * 1) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
});
