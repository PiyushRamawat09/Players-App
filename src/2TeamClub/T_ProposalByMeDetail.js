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
  Platform,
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

export default class T_ProposalByMeDetail extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      askMoreInfoModal: false,
      sendQueStatus: false,
      scheduleMeetingModal: false,
      meetingStatus: false,
      sendOfferModal: false,
      offerStatus: false,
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
        {/* AskMoreInfo modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.askMoreInfoModal}
          onRequestClose={() => {
            this.setState({ askMoreInfoModal: false });
          }}
        >
          <View style={{ flex: 1, backgroundColor: "#00000090", opacity: 4 }}>
            <SafeAreaView
              style={{ flex: 0, backgroundColor: Colors.whiteColor }}
            />
            <StatusBar
              barStyle="dark-content"
              backgroundColor={Colors.whiteColor}
              hidden={false}
              translucent={false}
              networkActivityIndicatorVisible={true}
            />
            <View
              style={{
                width: mobileW,
                height: (mobileH * 80) / 100,
                backgroundColor: Colors.whiteColor,
                position: "absolute",
                bottom: 0,
                borderTopLeftRadius: (mobileW * 4) / 100,
                borderTopRightRadius: (mobileW * 4) / 100,
              }}
            >
              {/* line */}
              <TouchableOpacity
                onPress={() => this.setState({ askMoreInfoModal: false })}
                style={{
                  width: (mobileW * 18) / 100,
                  height: (mobileW * 0.8) / 100,
                  backgroundColor: Colors.black_color,
                  marginTop: (mobileW * 2.5) / 100,
                  marginBottom: (mobileW * 12) / 100,
                  alignSelf: "center",
                  borderRadius: (mobileW * 2) / 100,
                }}
              ></TouchableOpacity>
              <View
                style={{ width: (mobileW * 85) / 100, alignSelf: "center" }}
              >
                <View>
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.5) / 100,
                      color: Colors.lightBlck,
                      // marginTop:mobileW*4/100,
                    }}
                  >
                    {Lang_chg.TransferPrice[config.language]}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.5) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 4) / 100,
                    }}
                  >
                    {Lang_chg.expectedSalary[config.language]}
                  </Text>
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.5) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 4) / 100,
                    }}
                  >
                    {Lang_chg.Note[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      marginTop: (mobileW * 4) / 100,
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.lightBlck,
                      }}
                    >
                      {Lang_chg.createQue[config.language]}
                    </Text>
                    <View
                      style={{
                        width: (mobileW * 7) / 100,
                        marginTop: (mobileW * 0.7) / 100,
                      }}
                    >
                      <Image
                        resizeMode="contain"
                        style={{
                          width: (mobileW * 3.5) / 100,
                          height: (mobileW * 3.5) / 100,
                          alignSelf: "center",
                        }}
                        source={localimag.AddPhotoPlusIcon}
                      ></Image>
                    </View>
                  </View>
                </View>

                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3) / 100,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 3) / 100,
                  }}
                >
                  Q. Whats your experience with youth between Band 12 Years old
                  and to experience the coaching methodology
                </Text>
                {/* line */}
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    height: (mobileW * 0.5) / 100,
                    backgroundColor: Colors.lightGray,
                    marginTop: (mobileW * 8) / 100,
                  }}
                ></View>
              </View>
              <TouchableOpacity
                onPress={() => {
                  this.setState({
                    askMoreInfoModal: false,
                    sendQueStatus: true,
                  });
                }}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  marginBottom: (mobileW * 10) / 100,
                  marginTop: (mobileW * 10) / 100,
                }}
              >
                <LinearGradient
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: (mobileW * 8) / 100,
                    width: (mobileW * 90) / 100,
                    paddingVertical: (mobileW * 3) / 100,
                    marginTop: (mobileW * 5) / 100,
                    marginBottom: (mobileW * 3) / 100,
                  }}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.whiteColor,
                    }}
                  >
                    {Lang_chg.Send[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        {/* Send offer  modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.sendOfferModal}
          onRequestClose={() => {
            this.setState({ sendOfferModal: false });
          }}
        >
          <View style={{ flex: 1, backgroundColor: "#00000090", opacity: 4 }}>
            <SafeAreaView
              style={{ flex: 0, backgroundColor: Colors.whiteColor }}
            />
            <StatusBar
              barStyle="dark-content"
              backgroundColor={Colors.whiteColor}
              hidden={false}
              translucent={false}
              networkActivityIndicatorVisible={true}
            />
            <View
              style={{
                width: mobileW,
                height: (mobileH * 80) / 100,
                backgroundColor: Colors.whiteColor,
                position: "absolute",
                bottom: 0,
                borderTopLeftRadius: (mobileW * 4) / 100,
                borderTopRightRadius: (mobileW * 4) / 100,
              }}
            >
              {/* line */}
              <TouchableOpacity
                onPress={() => this.setState({ sendOfferModal: false })}
                style={{
                  width: (mobileW * 18) / 100,
                  height: (mobileW * 0.8) / 100,
                  backgroundColor: Colors.black_color,
                  marginTop: (mobileW * 2.5) / 100,
                  marginBottom: (mobileW * 12) / 100,
                  alignSelf: "center",
                  borderRadius: (mobileW * 2) / 100,
                }}
              ></TouchableOpacity>
              <View
                style={{
                  width: (mobileW * 85) / 100,
                  alignSelf: "center",
                  bottom: 10,
                }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                  }}
                >
                  {Lang_chg.Note[config.language]}
                </Text>
                <View
                  style={{
                    width: (mobileW * 85) / 100,
                    borderRadius: 7,
                    flexDirection: "row",
                    marginTop: (mobileW * 1) / 100,
                    alignSelf: "center",
                  }}
                >
                  <View
                    style={{
                      width: "6%",
                      marginTop:
                        Platform.OS == "android"
                          ? (mobileW * 2.5) / 100
                          : (mobileW * 1.5) / 100,
                    }}
                  >
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.NotePen}
                    ></Image>
                  </View>
                  <TextInput
                    style={{
                      width: (mobileW * 75) / 100,
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      //marginLeft: mobileW * 1 / 100,
                      height: 100,
                      textAlignVertical: "top",
                      color: Colors.black_color,
                    }}
                    multiline={true}
                    maxLength={250}
                    placeholderTextColor={Colors.placeholder_color}
                    placeholder={Lang_chg.EnterNote[config.language]}
                    keyboardType="default"
                    returnKeyLabel="done"
                    returnKeyType="done"
                    ref={(input) => {
                      this.mobilefield = input;
                    }}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    onFocus={() => {
                      this.setState({ errorno: 0, activeinput: 1 });
                    }}
                    onChangeText={(txt) => {
                      this.setState({ message: txt });
                    }}
                  />
                </View>
                <View style={styles.BottomLine}></View>
              </View>
              <View
                style={{
                  width: (mobileW * 100) / 100,
                  marginTop: (mobileW * 3) / 100,
                  alignSelf: "center",
                }}
              >
                <Image
                  style={{
                    width: (mobileW * 100) / 100,
                    height: (mobileW * 40) / 100,
                    resizeMode: "contain",
                  }}
                  source={localimag.Group2822}
                ></Image>
              </View>

              <TouchableOpacity
                onPress={() => {
                  this.setState({ sendOfferModal: false, offerStatus: true });
                }}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 85) / 100,
                  alignSelf: "center",
                  marginBottom: (mobileW * 10) / 100,
                  marginTop: (mobileW * 10) / 100,
                }}
              >
                <LinearGradient
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: (mobileW * 8) / 100,
                    width: (mobileW * 90) / 100,
                    paddingVertical: (mobileW * 3) / 100,
                    marginTop: (mobileW * 5) / 100,
                    marginBottom: (mobileW * 3) / 100,
                  }}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.whiteColor,
                    }}
                  >
                    {Lang_chg.Send[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        {/* Schedule a meeting  modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.scheduleMeetingModal}
          onRequestClose={() => {
            this.setState({ scheduleMeetingModal: false });
          }}
        >
          <View style={{ flex: 1, backgroundColor: "#00000090", opacity: 4 }}>
            <SafeAreaView
              style={{ flex: 0, backgroundColor: Colors.whiteColor }}
            />
            <StatusBar
              barStyle="dark-content"
              backgroundColor={Colors.whiteColor}
              hidden={false}
              translucent={false}
              networkActivityIndicatorVisible={true}
            />
            <View
              style={{
                width: mobileW,
                height: (mobileH * 50) / 100,
                backgroundColor: Colors.whiteColor,
                position: "absolute",
                bottom: 0,
                borderTopLeftRadius: (mobileW * 4) / 100,
                borderTopRightRadius: (mobileW * 4) / 100,
              }}
            >
              {/* line */}
              <TouchableOpacity
                onPress={() => this.setState({ scheduleMeetingModal: false })}
                style={{
                  width: (mobileW * 18) / 100,
                  height: (mobileW * 0.8) / 100,
                  backgroundColor: Colors.black_color,
                  marginTop: (mobileW * 2.5) / 100,
                  marginBottom: (mobileW * 12) / 100,
                  alignSelf: "center",
                  borderRadius: (mobileW * 2) / 100,
                }}
              ></TouchableOpacity>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  bottom: 10,
                }}
              >
                {/* ----------Scheduled date---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                  }}
                >
                  {Lang_chg.scheduledDate[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.CalenderIcon}
                    ></Image>
                  </View>
                  <Text
                    style={[
                      styles.TextInputStyle,
                      {
                        paddingVertical: (mobileW * 2) / 100,
                      },
                    ]}
                  >
                    {Lang_chg.SelectDate[config.language]}
                  </Text>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.DownArrow}
                    ></Image>
                  </View>
                </View>
                <View style={styles.BottomLine}></View>
                {/* ----------Scheduled Time---------- */}
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 5) / 100,
                  }}
                >
                  {Lang_chg.scheduledTime[config.language]}
                </Text>
                <View style={styles.ViewText}>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 4) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.time}
                    ></Image>
                  </View>
                  <Text
                    style={[
                      styles.TextInputStyle,
                      {
                        paddingVertical: (mobileW * 2) / 100,
                      },
                    ]}
                  >
                    {Lang_chg.SelectTime[config.language]}
                  </Text>
                  <View style={{ width: "8%" }}>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.upArrow}
                    ></Image>
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 3) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.DownArrow}
                    ></Image>
                  </View>
                </View>
                <View style={styles.BottomLine}></View>
              </View>

              <TouchableOpacity
                onPress={() => {
                  this.setState({
                    scheduleMeetingModal: false,
                    meetingStatus: true,
                  });
                }}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  marginBottom: (mobileW * 10) / 100,
                  marginTop: (mobileW * 10) / 100,
                }}
              >
                <LinearGradient
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: (mobileW * 8) / 100,
                    width: (mobileW * 90) / 100,
                    paddingVertical: (mobileW * 3) / 100,
                    marginTop: (mobileW * 5) / 100,
                    marginBottom: (mobileW * 3) / 100,
                  }}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.whiteColor,
                    }}
                  >
                    {Lang_chg.scheduled[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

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
              marginTop: (mobileW * 3) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => this.props.navigation.goBack()}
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
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.greentabbottom,
                    marginTop: (mobileW * 4) / 100,
                  }}
                >
                  Goalkeeper
                </Text>

                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    flexDirection: "row",
                    marginTop: (mobileW * 1.3) / 100,
                  }}
                >
                  <View style={{ width: (mobileW * 6) / 100 }}>
                    <Image
                      source={localimag.Spanish}
                      style={{
                        height: (mobileW * 6) / 100,
                        width: (mobileW * 5) / 100,
                      }}
                    ></Image>
                  </View>
                  <View style={{ width: (mobileW * 25) / 100 }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        marginTop: (mobileW * 0.5) / 100,
                      }}
                    >
                      Spain
                    </Text>
                  </View>
                </View>
              </View>
              {/* player details */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 1) / 100,
                }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.3) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.Grey1,
                    marginTop: (mobileH * 0.5) / 100,
                    lineHeight: (mobileW * 4.5) / 100,
                  }}
                >
                  {Lang_chg.lorem_txt[config.language]}
                </Text>
              </View>
              {/* line */}
              <View
                style={{
                  width: (mobileW * 100) / 100,
                  height: (mobileW * 1) / 100,
                  backgroundColor: Colors.lightGray,
                  marginTop: (mobileW * 4) / 100,
                  marginBottom: (mobileW * 4) / 100,
                  alignSelf: "center",
                }}
              ></View>
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.black_color,
                    //marginTop: mobileW * 4/ 100
                  }}
                >
                  {Lang_chg.infoSubmitted[config.language]}
                </Text>
              </View>
              {/*  */}
              <LinearGradient
                colors={["#E9F2DF", Colors.whiteColor]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={{
                  backgroundColor: Colors.whiteColor,
                  paddingVertical: (mobileH * 2) / 100,
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  //paddingBottom: mobileH * 2.5 / 100,
                  marginTop: (mobileW * 3) / 100,
                  borderWidth: 1,
                  borderColor: Colors.lightGreen1,
                  borderRadius: (mobileW * 1.5) / 100,
                }}
              >
                {/*  */}
                <View
                  style={{
                    width: (mobileW * 80) / 100,
                    flexDirection: "row",
                    marginBottom: (mobileW * 1) / 100,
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
                    style={{ width: (mobileW * 50) / 100, alignSelf: "center" }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.black_color,
                        //marginTop: mobileH * 0.5 / 100
                      }}
                    >
                      Alex james, 20
                    </Text>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.greentabbottom,
                        marginTop: (mobileW * 0.5) / 100,
                      }}
                    >
                      Goalkeeper
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 20) / 100,
                      flexDirection: "row",
                    }}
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
                          fontSize: (mobileW * 2.8) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.black_color,
                          marginTop: (mobileH * 0.5) / 100,
                        }}
                      >
                        German
                      </Text>
                    </View>
                  </View>
                </View>
                {/*  */}
              </LinearGradient>
              {/* contract period */}
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.black_color,
                    marginTop: (mobileW * 5) / 100,
                  }}
                >
                  {Lang_chg.ContractPeriod[config.language]}
                </Text>
              </View>
              {/* date */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  paddingVertical: (mobileW * 2.5) / 100,
                }}
              >
                <View style={{ width: (mobileW * 6) / 100 }}>
                  <Image
                    source={localimag.CalenderIcon}
                    style={{
                      height: (mobileW * 4) / 100,
                      width: (mobileW * 4) / 100,
                      marginTop: (mobileW * 1) / 100,
                    }}
                  ></Image>
                </View>
                <View style={{ width: (mobileW * 60) / 100 }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 0.5) / 100,
                    }}
                  >
                    21-Jun-23 to 25-Jul-24
                  </Text>
                </View>
              </View>
              {/* line */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  height: (mobileW * 0.5) / 100,
                  backgroundColor: Colors.lightGray,
                  marginTop: (mobileW * 1) / 100,
                  alignSelf: "center",
                }}
              ></View>
              {/*TransferOwner */}
              <View
                style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.black_color,
                    marginTop: (mobileW * 4) / 100,
                  }}
                >
                  {Lang_chg.TransferOwner[config.language]}
                </Text>
                <Text
                  style={{
                    fontSize: (mobileW * 3.2) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileW * 2) / 100,
                  }}
                >
                  40%
                </Text>
              </View>
              {/* player details */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  flexDirection: "row",
                  marginTop: (mobileW * 1) / 100,
                }}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.2) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.lightBlck,
                    marginTop: (mobileH * 0.5) / 100,
                    lineHeight: (mobileW * 4.4) / 100,
                  }}
                >
                  {Lang_chg.lorem_txt[config.language]}
                </Text>
              </View>
              {/* more info view */}
              {this.state.sendQueStatus == true && (
                <View>
                  {/* line */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      height: (mobileW * 1) / 100,
                      backgroundColor: Colors.lightGray,
                      marginTop: (mobileW * 4) / 100,
                      //marginBottom:mobileW*4/100,
                      alignSelf: "center",
                    }}
                  ></View>
                  {/* more info submited by player */}
                  <View
                    style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.DarkGreen,
                        marginTop: (mobileW * 4) / 100,
                      }}
                    >
                      {Lang_chg.moreInfo[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.black_color,
                        marginTop: (mobileW * 4) / 100,
                      }}
                    >
                      {Lang_chg.TransferPrice[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontMedium,
                        fontSize: (mobileW * 3.3) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 1) / 100,
                      }}
                    >
                      $ 23,000
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.black_color,
                        marginTop: (mobileW * 3) / 100,
                      }}
                    >
                      {Lang_chg.expectedSalary[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontMedium,
                        fontSize: (mobileW * 3.3) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 1) / 100,
                      }}
                    >
                      $ 1,500
                    </Text>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        height: (mobileW * 0.5) / 100,
                        backgroundColor: Colors.lightGray,
                        marginTop: (mobileW * 1) / 100,
                        alignSelf: "center",
                      }}
                    ></View>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.black_color,
                        marginTop: (mobileW * 3) / 100,
                      }}
                    >
                      {Lang_chg.que[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.black_color,
                        marginTop: (mobileW * 1) / 100,
                      }}
                    >
                      Q. Whats your experience with youth between Band 12 Years
                      old and to experience the coaching methodology
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.3) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 2) / 100,
                      }}
                    >
                      {Lang_chg.lorem_txt[config.language]}
                    </Text>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        height: (mobileW * 0.5) / 100,
                        backgroundColor: Colors.lightGray,
                        marginTop: (mobileW * 5) / 100,
                        alignSelf: "center",
                      }}
                    ></View>
                    <Text
                      style={{
                        ffontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.black_color,
                        marginTop: (mobileW * 3) / 100,
                      }}
                    >
                      {Lang_chg.Note[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.3) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 2) / 100,
                      }}
                    >
                      {Lang_chg.lorem_txt[config.language]}
                    </Text>
                  </View>
                </View>
              )}
              {/* offer view */}
              {this.state.offerStatus == true && (
                <View>
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      height: (mobileW * 0.5) / 100,
                      backgroundColor: Colors.lightGray,
                      marginTop: (mobileW * 4) / 100,
                      alignSelf: "center",
                    }}
                  ></View>
                  {/* offer send by me */}
                  <View
                    style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                  >
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        marginTop: (mobileW * 5) / 100,
                      }}
                    >
                      {Lang_chg.offerSendByMe[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.black_color,
                        marginTop: (mobileW * 5) / 100,
                      }}
                    >
                      {Lang_chg.Note[config.language]}
                    </Text>
                    <Text
                      style={{
                        ffontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.3) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 2) / 100,
                      }}
                    >
                      {Lang_chg.lorem_txt[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      borderColor: Colors.greyColor,
                      borderWidth: 1,
                      borderRadius: (mobileW * 1) / 100,
                      flexDirection: "row",
                      paddingVertical: (mobileW * 2) / 100,
                      marginTop: (mobileW * 3) / 100,
                    }}
                  >
                    <View
                      style={{
                        width: (mobileW * 15) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <Image
                        source={localimag.pdfIcon}
                        style={{
                          height: (mobileW * 8) / 100,
                          width: (mobileW * 8) / 100,
                          alignSelf: "center",
                        }}
                      ></Image>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 70) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3) / 100,
                          color: Colors.lightBlck,
                        }}
                      >
                        Attachments.pdf
                      </Text>
                      <Text
                        style={{
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 2.4) / 100,
                          color: Colors.greyColor,
                        }}
                      >
                        200 KB
                      </Text>
                    </View>
                  </View>
                  {/* offer send by players */}
                  <View
                    style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                  >
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.DarkGreen,
                        marginTop: (mobileW * 5) / 100,
                      }}
                    >
                      {Lang_chg.offerSendByPlayer[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.5) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 5) / 100,
                      }}
                    >
                      {Lang_chg.Note[config.language]}
                    </Text>
                    <Text
                      style={{
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3.3) / 100,
                        color: Colors.lightBlck,
                        marginTop: (mobileW * 2) / 100,
                      }}
                    >
                      {Lang_chg.lorem_txt[config.language]}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      borderColor: Colors.greyColor,
                      borderWidth: 1,
                      borderRadius: (mobileW * 1) / 100,
                      flexDirection: "row",
                      paddingVertical: (mobileW * 2) / 100,
                      marginTop: (mobileW * 3) / 100,
                    }}
                  >
                    <View
                      style={{
                        width: (mobileW * 15) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <Image
                        source={localimag.pdfIcon}
                        style={{
                          height: (mobileW * 8) / 100,
                          width: (mobileW * 8) / 100,
                          alignSelf: "center",
                        }}
                      ></Image>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 70) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3) / 100,
                          color: Colors.lightBlck,
                        }}
                      >
                        Attachments.pdf
                      </Text>
                      <Text
                        style={{
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 2.4) / 100,
                          color: Colors.greyColor,
                        }}
                      >
                        200 KB
                      </Text>
                    </View>
                  </View>
                </View>
              )}
              {/* meeting view */}
              {this.state.meetingStatus == true && (
                <View
                  style={{
                    width: (mobileW * 100) / 100,
                    marginTop: (mobileH * 3) / 100,
                    paddingLeft: (mobileW * 5) / 100,
                    alignSelf: "center",
                    paddingBottom: (mobileH * 3) / 100,
                    paddingTop: (mobileH * 0) / 100,
                    backgroundColor: "#f8fbf4",
                  }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.DarkGreen,
                      marginTop: (mobileW * 3) / 100,
                    }}
                  >
                    {Lang_chg.scheduled_Meeting[config.language]}
                  </Text>
                  <View style={{ flexDirection: "row" }}>
                    <View style={{ width: (mobileW * 70) / 100 }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.6) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.lightBlck,
                          // marginTop: mobileW * 2/ 100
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
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate("T_VideoCall1")
                      }
                      style={{
                        width: (mobileW * 20) / 100,
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        style={{
                          width: (mobileW * 10) / 100,
                          height: (mobileW * 10) / 100,
                          resizeMode: "contain",
                          alignSelf: "center",
                          //marginTop:mobileW*2/100
                        }}
                        source={localimag.camaragreen}
                      ></Image>
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {/* Ask more info and reject btn */}

              {this.state.sendQueStatus == false && (
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: "center",
                    flexDirection: "row",
                    marginTop: (mobileW * 3) / 100,
                  }}
                >
                  <View
                    style={{ width: (mobileW * 40) / 100, alignSelf: "center" }}
                  >
                    <TouchableOpacity
                      style={{
                        width: (mobileW * 38) / 100,
                        marginTop: (mobileW * 1) / 100,
                      }}
                      onPress={() => this.setState({ askMoreInfoModal: true })}
                      activeOpacity={0.7}
                    >
                      <LinearGradient
                        style={{
                          paddingVertical: (mobileH * 1.5) / 100,
                          //justifyContent:'flex-end',
                          //alignItems: 'center',
                          borderRadius: (mobileW * 8) / 100,
                          width: (mobileW * 38) / 100,
                        }}
                        start={{ x: 1, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                      >
                        <Text
                          style={{
                            fontSize: (mobileW * 2.8) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.whiteColor,
                            textAlign: "center",
                          }}
                        >
                          {Lang_chg.AskMoreInformation[config.language]}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                  <View
                    style={{ width: (mobileW * 40) / 100, alignSelf: "center" }}
                  >
                    <TouchableOpacity
                      style={{
                        width: (mobileW * 30) / 100,
                        marginTop: (mobileW * 1) / 100,
                      }}
                      //onPress={() => this.props.navigation.navigate('ProposalsDetails',{tabStatus:this.state.Tab})}
                      activeOpacity={0.7}
                    >
                      <TouchableOpacity
                        style={{
                          paddingVertical: (mobileH * 1.3) / 100,
                          borderRadius: (mobileW * 8) / 100,
                          width: (mobileW * 20) / 100,
                          borderColor: Colors.pitch,
                          borderWidth: 1,
                          borderRadius: (mobileW * 4) / 100,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: (mobileW * 2.58) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.DrakPink,
                            textAlign: "center",
                          }}
                        >
                          {Lang_chg.Reject[config.language]}
                        </Text>
                      </TouchableOpacity>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
              {/* send offer and reject btn */}

              {this.state.sendQueStatus == false ||
                (this.state.offerStatus == false && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                      marginTop: (mobileW * 3) / 100,
                    }}
                  >
                    {/* send offer btn */}
                    <View
                      style={{
                        width: (mobileW * 26) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 25) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() => this.setState({ sendOfferModal: true })}
                        activeOpacity={0.7}
                      >
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileH * 1) / 100,
                            //justifyContent:'flex-end',
                            //alignItems: 'center',
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 25) / 100,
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
                            {Lang_chg.SendOffer[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                    {/* reject btn */}
                    <View
                      style={{
                        width: (mobileW * 40) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        //onPress={() => this.props.navigation.navigate('ProposalsDetails',{tabStatus:this.state.Tab})}
                        activeOpacity={0.7}
                      >
                        <TouchableOpacity
                          style={{
                            paddingVertical: (mobileH * 0.8) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 20) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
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
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              {/* Schedule meeting and reject btn */}

              {this.state.sendQueStatus == false ||
                this.state.offerStatus == false ||
                (this.state.meetingStatus == false && (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                      marginTop: (mobileW * 3) / 100,
                    }}
                  >
                    <View
                      style={{
                        width: (mobileW * 36) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 36) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        onPress={() =>
                          this.setState({ scheduleMeetingModal: true })
                        }
                        activeOpacity={0.7}
                      >
                        <LinearGradient
                          style={{
                            paddingVertical: (mobileH * 1) / 100,
                            //justifyContent:'flex-end',
                            //alignItems: 'center',
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 35) / 100,
                          }}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                        >
                          <Text
                            style={{
                              fontSize: (mobileW * 2.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.whiteColor,
                              textAlign: "center",
                            }}
                          >
                            {Lang_chg.schedule_a_Meeting[config.language]}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        width: (mobileW * 40) / 100,
                        alignSelf: "center",
                      }}
                    >
                      <TouchableOpacity
                        style={{
                          width: (mobileW * 30) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        //onPress={() => this.props.navigation.navigate('ProposalsDetails',{tabStatus:this.state.Tab})}
                        activeOpacity={0.7}
                      >
                        <TouchableOpacity
                          style={{
                            paddingVertical: (mobileH * 0.8) / 100,
                            borderRadius: (mobileW * 8) / 100,
                            width: (mobileW * 20) / 100,
                            borderColor: Colors.pitch,
                            borderWidth: 1,
                            borderRadius: (mobileW * 4) / 100,
                          }}
                        >
                          <Text
                            style={{
                              fontSize: (mobileW * 2.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.DrakPink,
                              textAlign: "center",
                            }}
                          >
                            {Lang_chg.Reject[config.language]}
                          </Text>
                        </TouchableOpacity>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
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
    width: (mobileW * 85) / 100,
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
