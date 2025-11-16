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
  FlatList,
  Modal,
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
  consolepro,
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LinearGradient from "react-native-linear-gradient";

export default class T_ScheduledMeetDetails extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      sendproposalModal: false,
      addMoreStatus: true,
    };
  }
  componentDidMount() {
    consolepro.consolelog("tabStatus", this.state.tabStatus);
  }
  render() {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.whiteColor,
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

          {/* Header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              flexDirection: "row",
            }}
          >
            <TouchableOpacity
              onPress={() =>
                this.props.navigation.navigate("T_ProposalsDetail")
              }
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            >
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 4) / 100,
                  height: (mobileW * 4) / 100,
                }}
                source={localimag.BackArrow}
              ></Image>
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100, alignSelf: "center" }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  marginTop: (mobileH * 0.5) / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Details[config.language]}
              </Text>
            </View>
            <View
              style={{ width: (mobileW * 10) / 100, alignSelf: "center" }}
            ></View>
          </View>
          <ScrollView
            style={{ backgroundColor: "#fff" }}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: (mobileH * 20) / 100,
            }}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
          >
            <View style={{ width: (mobileW * 100) / 100, alignSelf: "center" }}>
              {/*  */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  flexDirection: "row",
                  marginTop: (mobileW * 10) / 100,
                  alignSelf: "center",
                }}
              >
                <View
                  style={{ width: (mobileW * 15) / 100, alignSelf: "center" }}
                >
                  <Image
                    source={localimag.boy4}
                    style={{
                      height: (mobileW * 12) / 100,
                      width: (mobileW * 12) / 100,
                      borderRadius: (mobileW * 6) / 100,
                    }}
                  />
                </View>
                <View
                  style={{ width: (mobileW * 55) / 100, alignSelf: "center" }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      //marginTop: mobileH * 0.5 / 100
                    }}
                  >
                    Alex james, 20
                  </Text>
                  <Text
                    style={{
                      fontSize: (mobileW * 3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.greentabbottom,
                      marginTop: (mobileW * 0.5) / 100,
                    }}
                  >
                    Goalkeeper
                  </Text>
                </View>
                <View
                  style={{ width: (mobileW * 20) / 100, flexDirection: "row" }}
                >
                  <View
                    style={{
                      width: (mobileW * 4) / 100,
                      marginLeft: (mobileW * 1) / 100,
                    }}
                  >
                    <Image
                      source={localimag.germanflag}
                      style={{
                        height: (mobileW * 3.5) / 100,
                        width: (mobileW * 3.5) / 100,
                        marginTop: (mobileW * 1.3) / 100,
                      }}
                    ></Image>
                  </View>
                  <View style={{ width: (mobileW * 15) / 100 }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 2.7) / 100,
                        fontFamily: Font.FontMedium,
                        color: Colors.lightBlck,
                        marginTop: (mobileH * 0.5) / 100,
                      }}
                    >
                      German
                    </Text>
                  </View>
                </View>
              </View>

              {/* line */}
              <View
                style={{
                  width: (mobileW * 100) / 100,
                  height: (mobileW * 0.5) / 100,
                  backgroundColor: Colors.lightGray,
                  marginTop: (mobileW * 6) / 100,
                  alignSelf: "center",
                }}
              ></View>
              {/* questions */}
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.4) / 100,
                    color: Colors.black_color,
                    marginTop: (mobileW * 6) / 100,
                  }}
                >
                  Q. Whats your experience with youth between Band 12 Years old
                  and to experience the coaching methodology
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontMedium,
                    fontSize: (mobileW * 3) / 100,
                    color: Colors.black_color,
                    marginTop: (mobileW * 2) / 100,
                  }}
                >
                  {Lang_chg.lorem_txt[config.language]}
                </Text>
                {/* line */}
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    height: 1,
                    backgroundColor: Colors.Grey5,
                    marginTop: (mobileW * 4) / 100,
                    alignSelf: "center",
                  }}
                ></View>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.4) / 100,
                    color: Colors.black_color,
                    marginTop: (mobileW * 4) / 100,
                  }}
                >
                  Q. Whats your experience with youth between Band 12 Years old
                  and to experience the coaching methodology
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontMedium,
                    fontSize: (mobileW * 3) / 100,
                    color: Colors.black_color,
                    marginTop: (mobileW * 2) / 100,
                  }}
                >
                  {Lang_chg.lorem_txt[config.language]}
                </Text>
                {/* line */}
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    height: (mobileW * 0.2) / 100,
                    backgroundColor: Colors.Grey5,
                    marginTop: (mobileW * 4) / 100,
                    alignSelf: "center",
                  }}
                ></View>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.4) / 100,
                    color: Colors.black_color,
                    marginTop: (mobileW * 4) / 100,
                  }}
                >
                  Q. Whats your experience with youth between Band 12 Years old
                  and to experience the coaching methodology
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontMedium,
                    fontSize: (mobileW * 3) / 100,
                    color: Colors.black_color,
                    marginTop: (mobileW * 2) / 100,
                  }}
                >
                  {Lang_chg.lorem_txt[config.language]}
                </Text>
              </View>

              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.DarkGreen,
                    marginTop: (mobileW * 4) / 100,
                  }}
                >
                  {Lang_chg.scheduled_Meeting[config.language]}
                </Text>
                <Text
                  style={{
                    fontSize: (mobileW * 3.4) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 2) / 100,
                  }}
                >
                  {Lang_chg.meetingScheduledOn[config.language]}
                </Text>
                <Text
                  style={{
                    fontSize: (mobileW * 3.6) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 2) / 100,
                  }}
                >
                  07-Apr-23, 10:00AM
                </Text>
              </View>
              {/*select player btn  */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 6) / 100,
                }}
              >
                <TouchableOpacity
                  style={{
                    width: (mobileW * 32) / 100,
                    marginTop: (mobileW * 1) / 100,
                    alignSelf: "center",
                  }}
                  onPress={() => this.setState({ scheduleMeetingModal: true })}
                  activeOpacity={0.7}
                >
                  <LinearGradient
                    style={{
                      paddingVertical: (mobileW * 1.5) / 100,
                      borderRadius: (mobileW * 8) / 100,
                      width: (mobileW * 30) / 100,
                    }}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 2.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                        textAlign: "center",
                      }}
                    >
                      {Lang_chg.SelectPlayer[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
                <View
                  style={{ width: (mobileW * 40) / 100, alignSelf: "center" }}
                >
                  <TouchableOpacity
                    style={{
                      paddingVertical: (mobileW * 1.5) / 100,
                      borderRadius: (mobileW * 8) / 100,
                      width: (mobileW * 18) / 100,
                      borderColor: Colors.pitch,
                      borderWidth: 1,
                      marginTop: (mobileW * 1) / 100,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 2.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.DrakPink,
                        textAlign: "center",
                      }}
                    >
                      {Lang_chg.Reject[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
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
  RecruiterView: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 46) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 38) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 4.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 1.2) / 100,
    alignSelf: "flex-start",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  ProposalView: {
    width: (mobileW * 92) / 100,
    marginTop: (mobileH * 2) / 100,
    alignSelf: "center",
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 1.2) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 2) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
  },
  BottomLine: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.Grey2,
  },
  ViewText1: {
    flexDirection: "row",
    width: (mobileW * 42) / 100,
    alignSelf: "center",
    justifyContent: "space-between",
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
  },
  ArrowStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 5) / 100,
    resizeMode: "contain",
  },
  TextInputStyle: {
    width: (mobileW * 75) / 100,
    color: Colors.Grey1,
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    padding: (mobileW * 0.2) / 100,
    marginTop: (mobileH * 2) / 100,
  },
  ProposalView1: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 1) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2.2) / 100,
    marginTop: (mobileH * 2.5) / 100,
    alignSelf: "center",
    borderColor: Colors.Greentxt,
    borderWidth: 0.4,
  },
});
