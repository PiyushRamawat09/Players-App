import React, { Component } from "react";
import {
  Text,
  BackHandler,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Alert,
  View,
  StyleSheet,
  Keyboard,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  Image,
  Modal,
  FlatList,
  ScrollView,
  RadioButton,
  Button,
  TextInput,
} from "react-native";
import {
  config,
  msgProvider,
  localStorage,
  apifuntion,
  msgText,
  msgTitle,
  consolepro,
  Lang_chg,
  Font,
  Colors,
  mobileH,
  mobileW,
  localimag,
  notification,
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LinearGradient from "react-native-linear-gradient";

class R_filter extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      selectType: false,
    };
  }

  componentDidMount() {
    consolepro.consolelog("iam recruiter msg page");
  }

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            // backgroundColor={Colors.back_color}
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
              marginTop: (mobileW * 1) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => this.props.navigation.goBack()}
              style={{ width: (mobileW * 10) / 100 }}
            >
              <Image
                source={localimag.BackArrow}
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                }}
              />
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100 }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  //marginTop: mobileH * 0.5 / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Filter_txt[config.language]}
              </Text>
            </View>
            <View style={{ width: (mobileW * 10) / 100 }}></View>
          </View>
          {/* Header end*/}
          <KeyboardAwareScrollView
            contentContainerStyle={{
              flexGrow: 1,
              backgroundColor: Colors.whiteColor,
              paddingBottom: (mobileH * 5) / 100,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 5) / 100,
              }}
            >
              {/* ----------position---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.postion[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <Text style={styles.TextStyle}>
                  {Lang_chg.Select_postion[config.language]}
                </Text>
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.RightArrow}
                  ></Image>
                </View>
              </View>
              {/* ----------Country---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.Country_txt[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <Text style={styles.TextStyle}>
                  {Lang_chg.SelectCountry_txt[config.language]}
                </Text>
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.RightArrow}
                  ></Image>
                </View>
              </View>

              {/* ----------statistics---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.statistics[config.language]}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  justifyContent: "center",
                  alignItems: "center",
                  borderColor: Colors.Grey4,
                  borderWidth: 1,
                  borderRadius: (mobileW * 1) / 100,
                }}
              >
                <TextInput
                  style={styles.TextInputStyle}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ dob: txt });
                  }}
                  maxLength={100}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enter_statistics[config.language]}
                />
              </View>
              {/* ----------age---------- */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.Age[config.language]}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  justifyContent: "center",
                  alignItems: "center",
                  borderColor: Colors.Grey4,
                  borderWidth: 1,
                  borderRadius: (mobileW * 1) / 100,
                }}
              >
                <TextInput
                  style={styles.TextInputStyle}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ dob: txt });
                  }}
                  maxLength={100}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enterAge[config.language]}
                />
              </View>
              {/* ----------button---------- */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  marginTop: (mobileH * 35) / 100,
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={{
                    width: (mobileW * 43) / 100,
                    paddingVertical: (mobileW * 3) / 100,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: (mobileW * 8) / 100,
                    borderWidth: 1,
                    borderColor: Colors.lightGreen1,
                  }}
                  //onPress={() => { this.props.navigation.navigate('R_Search_Candidate') }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 3.7) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.ButtonYellow,
                    }}
                  >
                    {Lang_chg.reset_txt[config.language]}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.7}
                  // onPress={() => { this.props.navigation.navigate('R_Search_Candidate') }}
                >
                  <LinearGradient
                    style={{
                      width: (mobileW * 43) / 100,
                      paddingVertical: (mobileW * 3.2) / 100,
                      alignSelf: "center",
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: (mobileW * 8) / 100,
                    }}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 3.7) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                      }}
                    >
                      {Lang_chg.search[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
      </View>
    );
  }
}
export default R_filter;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  // image:{
  //     height:mobileW*3.7/100,
  //     width:mobileW*3.7/100,
  //     marginTop:mobileW*0.4/100,
  // },
  image: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: "contain",
  },
  Labeltxt: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.FontBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 4) / 100,
    marginBottom: (mobileW * 2) / 100,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.Grey4,
    borderWidth: 1,
    borderRadius: (mobileW * 1) / 100,
    paddingVertical: (mobileW * 1) / 100,
    //padding: mobileW * 0.2 / 100,
  },
  TextInputStyle: {
    width: (mobileW * 87) / 100,
    color: Colors.GreyPlaceholder,
    // justifyContent: 'center',
    //paddingLeft: mobileW * 1.5 / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.3) / 100,
    paddingLeft: (mobileW * 2) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical:
      config.device_type == "ios" ? (mobileW * 3.5) / 100 : (mobileW * 2) / 100,
  },
  TextStyle: {
    width: (mobileW * 80) / 100,
    color: Colors.GreyPlaceholder,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 1) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical:
      config.device_type == "ios" ? (mobileW * 2.8) / 100 : (mobileW * 2) / 100,
  },
});
