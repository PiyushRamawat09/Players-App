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

export default class ProposalsDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  componentDidMount() {}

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
        {/* ======================for header============= */}
        <View
          style={{
            backgroundColor: Colors.theme_color,
            height: (mobileH * 9) / 100,
            flexDirection: "row",
            alignItems: "center",
            width: mobileW,
          }}
        >
          {/* =================view=========== */}
          <View
            style={{
              width: (mobileW * 15) / 100,
            }}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => this.props.navigation.goBack()}
            >
              <Image
                source={localimag.back}
                resizeMode="cover"
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                  alignSelf: "center",
                }}
              ></Image>
            </TouchableOpacity>
          </View>
          {/* ===========================for text ============== */}
          <View
            style={{
              width: (mobileW * 70) / 100,
            }}
          >
            <Text
              style={{
                fontSize: (mobileW * 5) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.whiteColor,
                textAlign: "center",
              }}
            >
              {Lang_chg.Detail[config.language]}
            </Text>
          </View>
          {/* =====================for icon */}
          <View
            style={{
              width: (mobileW * 15) / 100,
            }}
          ></View>
        </View>

        {/* ===================header end=============== */}
        <View
          style={{
            alignItems: "center",
            borderTopRightRadius: (mobileW * 4) / 100,
            borderTopLeftRadius: (mobileW * 4) / 100,
            backgroundColor: Colors.whiteColor,
            height: mobileH,
          }}
        >
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              paddingBottom: (mobileH * 30) / 100,
            }}
            keyboardShouldPersistTaps="handled"
          >
            {/* ==================for view ============== */}
            <View
              style={{
                flexDirection: "row",
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: (mobileH * 2) / 100,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  width: (mobileW * 65) / 100,
                  // backgroundColor:'red',
                  // marginTop: mobileH * 1.5 / 100,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 15) / 100,
                    // backgroundColor:'red',
                    //  alignItems:'center'
                  }}
                >
                  <Image
                    style={{
                      width: (mobileW * 14) / 100,
                      height: (mobileW * 14) / 100,
                      // backgroundColor:'red'
                    }}
                    resizeMode="contain"
                    source={localimag.Atletico_Madrid_2017_logo4}
                  ></Image>
                </View>
                <View>
                  <Text style={styles.Nametxt}>
                    {Lang_chg.Atlético_Madrid[config.language]}
                  </Text>
                  <Text
                    style={{
                      fontSize: (mobileW * 3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.Greentxt,
                    }}
                  >
                    {Lang_chg.Goalkeeper[config.language]}
                  </Text>
                </View>
              </View>

              {/* -----------Notification----------- */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.7}
                  // onPress={() => { this.props.navigation.navigate('Notifications') }}
                >
                  <Image
                    style={{
                      height: (mobileW * 5) / 100,
                      width: (mobileW * 5) / 100,
                    }}
                    resizeMode="contain"
                    source={localimag.Spanish}
                  ></Image>
                </TouchableOpacity>
                <Text
                  style={{
                    fontSize: (mobileW * 2.9) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.black_color,
                    marginLeft: (mobileW * 1) / 100,
                  }}
                >
                  {"Spain"}
                </Text>
              </View>
            </View>
            {/* ----------------------- */}
            <View
              style={{
                width: (mobileW * 89) / 100,
                alignSelf: "center",
                alignItems: "center",
                marginTop: (mobileH * 0.6) / 100,
              }}
            >
              <Text
                // numberOfLines={2}
                style={[styles.Emailtxt, {}]}
              >
                {Lang_chg.LoremIpsum[config.language]}
              </Text>
            </View>
            {/* =============================for border view================= */}
            <View
              style={{
                width: mobileW,
                alignSelf: "center",
                borderBottomWidth: 4,
                borderBottomColor: Colors.Gery6,
                marginTop: (mobileH * 2) / 100,
              }}
            ></View>

            {/* ----------------------- */}
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                // alignItems: 'center',
                marginTop: (mobileH * 0.6) / 100,
              }}
            >
              <Text
                // numberOfLines={2}
                style={[styles.Nametxt, {}]}
              >
                {Lang_chg.InfoSubmittedByYou[config.language]}
              </Text>
            </View>
            {/* ====================for greadiant view============= */}
            <LinearGradient
              style={styles.ProposalView}
              start={{ x: 1, y: 0 }}
              end={{ x: 1, y: 1 }}
              colors={["#E0ECD1", "#ffffff"]}
            >
              <View
                style={{
                  flexDirection: "row",
                  width: (mobileW * 85) / 100,
                  alignSelf: "center",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    width: (mobileW * 65) / 100,
                    // backgroundColor:'red',
                    // marginTop: mobileH * 1.5 / 100,
                  }}
                >
                  <View
                    style={{
                      width: (mobileW * 16) / 100,
                      // backgroundColor:'red',
                      //  alignItems:'center'
                    }}
                  >
                    <Image
                      style={{
                        width: (mobileW * 14) / 100,
                        height: (mobileW * 14) / 100,
                        borderRadius: (mobileW * 15) / 100,
                        // backgroundColor:'red'
                      }}
                      resizeMode="cover"
                      source={localimag.Boy2}
                    ></Image>
                  </View>
                  <View>
                    <Text style={styles.Nametxt}>
                      {Lang_chg.Alex_James[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.Greentxt,
                      }}
                    >
                      {Lang_chg.Goalkeeper[config.language]}
                    </Text>
                  </View>
                </View>

                {/* -----------Notification----------- */}
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",

                    // backgroundColor:'red'
                  }}
                >
                  <TouchableOpacity
                    activeOpacity={0.7}
                    // onPress={() => { this.props.navigation.navigate('Notifications') }}
                  >
                    <Image
                      style={{
                        height: (mobileW * 5) / 100,
                        width: (mobileW * 5) / 100,
                      }}
                      resizeMode="contain"
                      source={localimag.Spanish}
                    ></Image>
                  </TouchableOpacity>
                  <Text
                    style={{
                      fontSize: (mobileW * 2.9) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.black_color,
                      marginLeft: (mobileW * 1) / 100,
                    }}
                  >
                    {"German"}
                  </Text>
                </View>
              </View>
            </LinearGradient>

            {/* --------------for text --------- */}
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                // alignItems: 'center',
                marginTop: (mobileH * 1) / 100,
              }}
            >
              <Text
                // numberOfLines={2}
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                }}
              >
                {Lang_chg.Contract_Period[config.language]}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: (mobileW * 37) / 100,
                  marginTop: (mobileH * 0.5) / 100,
                }}
              >
                <Image
                  style={{
                    height: (mobileW * 4) / 100,
                    width: (mobileW * 4) / 100,
                  }}
                  resizeMode="contain"
                  source={localimag.CalenderIcon}
                ></Image>

                <Text
                  style={{
                    fontSize: (mobileW * 3) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.black_color,
                    marginLeft: (mobileW * 1.5) / 100,
                  }}
                >
                  {Lang_chg.Jun[config.language]}
                </Text>
              </View>
              {/* ========================for border view======= */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  borderBottomWidth: 1,
                  borderBottomColor: Colors.Grey1,
                  marginTop: (mobileH * 1.5) / 100,
                }}
              ></View>
              <Text
                // numberOfLines={2}
                style={{
                  marginTop: (mobileH * 1) / 100,
                  color: Colors.black_color,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                }}
              >
                {Lang_chg.Transfer_Owner[config.language]}
              </Text>
              <Text
                // numberOfLines={2}
                style={{
                  paddingVertical: (mobileH * 0.5) / 100,
                  color: Colors.black_color,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                }}
              >
                {Lang_chg.Transfer40[config.language]}
              </Text>
              <Text
                // numberOfLines={2}
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                }}
              >
                {Lang_chg.LoremIpsum[config.language]}
              </Text>

              <TouchableOpacity
                onPress={() => this.props.navigation.navigate("TransferPrice")}
                activeOpacity={0.7}
              >
                <LinearGradient
                  style={[
                    styles.LinearButton,
                    { marginTop: (mobileH * 2.5) / 100 },
                  ]}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text style={styles.Buttontxt}>
                    {Lang_chg.Ask_more_information[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </KeyboardAwareScrollView>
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
  Active_View: {
    width: "100%",
    alignSelf: "center",
    alignItems: "center",
    //   marginTop: mobileH * 0.7 / 100,
    borderBottomColor: Colors.theme_color,
    borderBottomWidth: 4,
    paddingVertical: (mobileH * 1) / 100,
  },
  Deactive_View: {
    width: "100%",
    alignSelf: "center",
    alignItems: "center",
    // marginTop: mobileH * 0.7 / 100,
    // borderBottomColor: Colors.border_tab,
    // borderBottomWidth: 1,
    paddingVertical: (mobileH * 1) / 100,
  },
  Active_txt: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.mediumFont,
    color: Colors.whiteColor,
  },
  Deactive_txt: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.mediumFont,
    color: Colors.black,
  },
  Maintab: {
    width: "100%",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: (mobileW * 1) / 100,
    //  backgroundColor: Colors.redColor,
    //  paddingVertical:mobileH*0.5/100,
    borderBottomColor: Colors.border_tab,
    borderBottomWidth: 2,
    //  marginTop:mobileH*1/100,
    borderTopLeftRadius: (mobileW * 4.5) / 100,
    borderTopRightRadius: (mobileW * 4.5) / 100,
    marginBottom: (mobileH * 0.2) / 100,
    // shadowColor: "#000000", marginTop: mobileH * 8 / 100,
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.17, shadowRadius: 3.05, elevation: 4
  },
  linearGradient1: {
    marginTop: (mobileH * 1) / 100,
    height: (mobileH * 9) / 100,
    width: (mobileW * 100) / 100,
    // borderTopLeftRadius: mobileW*4.5/100, // <-- Outer Border Radius
    // borderTopRightRadius: mobileW*4.5/100, // <-- Outer Border Radius
  },
  HeaderImages: {
    width: (mobileW * 7.5) / 100,
    height: (mobileW * 7.5) / 100,
  },
  HeaderImages1: {
    width: (mobileW * 10) / 100,
    height: (mobileW * 10) / 100,
    borderRadius: (mobileW * 5) / 100,
    backgroundColor: "red",
  },
  HeaderText: {
    fontSize: (mobileW * 4.2) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginRight: (mobileW * 2) / 100,
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 2.5) / 100,
    backgroundColor: "red",
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 90) / 100,
  },

  ViewAlltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 42) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    // marginTop: mobileH * 0.9 / 100
  },
  Emailtxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.Grey1,
    textAlign: "justify",

    // width:mobileW*85/100
  },
  LinearButton: {
    width: (mobileW * 45) / 100,
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 1) / 100,
    // alignSelf: 'center',
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  ProposalView: {
    width: (mobileW * 90) / 100,
    borderRadius: (mobileW * 1) / 100,
    alignItems: "center",
    alignSelf: "center",
    paddingVertical: (mobileH * 2) / 100,
    // marginRight: mobileW * 1 / 100,
    marginTop: (mobileH * 2.5) / 100,
    borderWidth: 0.6,
    borderColor: Colors.ButtonYellow,
    // elevation: 3,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 0 },
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.4) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 1) / 100,
  },
  realestateBox: {
    width: (mobileW * 92) / 100,
    paddingBottom: (mobileW * 3) / 100,
    alignSelf: "center",
    borderRadius: (mobileW * 3) / 100,
    marginTop: (mobileW * 2) / 100,
    backgroundColor: Colors.white_color,
    alignItems: "center",
    shadowColor: "#000000",
    marginBottom: (mobileW * 2) / 100,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.17,
    shadowRadius: 3.05,
    elevation: 4,
  },
  realestateImage: {
    width: (mobileW * 92) / 100,
    height: (mobileW * 36) / 100,
    borderTopLeftRadius: (mobileW * 3) / 100,
    borderTopRightRadius: (mobileW * 3) / 100,
  },
  SaleViewProperty: {
    width: (mobileW * 43) / 100,
    height: (mobileW * 16) / 100,
    borderRadius: (mobileW * 2.5) / 100,
    borderWidth: (mobileW * 0.1) / 100,
    borderColor: Colors.black,
  },
  SaleViewProperty1: {
    flexDirection: "row",
    width: (mobileW * 29) / 100,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: (mobileH * 1.5) / 100,
  },
  estatehomeImage: {
    width: (mobileW * 6.5) / 100,
    height: (mobileW * 6.5) / 100,
  },
  KoloMuanitxt: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    paddingTop: (mobileH * 0.8) / 100,
  },
  KoloMuanitxt1: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
    paddingTop: (mobileH * 0.8) / 100,
  },
  Bayerntxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
    paddingLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallImage: {
    height: (mobileW * 2) / 100,
    width: (mobileW * 2) / 100,
  },
  residentalSmalltxt: {
    fontSize: (mobileW * 2.7) / 100,
    color: Colors.greyColor,
    fontFamily: Font.FontRegular,
    marginLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallView: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: (mobileW * 3) / 100,
  },
});
