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

export default class TransferPrice extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Price: "",
      salary: "",
      note: "",
    };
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
            {/* <Text style={{
                            fontSize: mobileW * 5 / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.whiteColor,
                            textAlign: 'center'
                        }}>{Lang_chg.Detail[config.language]}</Text> */}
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
              // paddingBottom: mobileH * 30 / 100
            }}
            keyboardShouldPersistTaps="handled"
          >
            {/* ====================for text view============= */}

            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                marginTop: (mobileW * 1) / 100,
                borderTopLeftRadius: (mobileW * 18) / 100,
                // bottom: 35,
              }}
            >
              <Text style={styles.Labeltxt}>
                {Lang_chg.TransferPrice[config.language]}
              </Text>
              <View style={[styles.ViewText, { alignItems: "center" }]}>
                <View style={{ width: "8%", alignItems: "center" }}>
                  {/* <Image style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, resizeMode: 'contain', }}
                                        source={localimag.MailIcon}>
                                    </Image> */}
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 4) / 100,
                    }}
                  >
                    {"$"}
                  </Text>
                </View>
                <TextInput
                  value={"" + this.state.Price + ""}
                  style={styles.TextInputStyle}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ Price: txt });
                  }}
                  maxLength={15}
                  keyboardType={"number-pad"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.Enter_TransferPrice[config.language]}
                />
              </View>
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.Black,
                }}
              ></View>
              {/* ===============for salary======= */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.Salary_How[config.language]}
              </Text>
              <View style={[styles.ViewText, { alignItems: "center" }]}>
                <View style={{ width: "8%", alignItems: "center" }}>
                  {/* <Image style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, resizeMode: 'contain', }}
                                        source={localimag.MailIcon}>
                                    </Image> */}
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 4) / 100,
                    }}
                  >
                    {"$"}
                  </Text>
                </View>
                <TextInput
                  value={"" + this.state.salary + ""}
                  style={styles.TextInputStyle}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ salary: txt });
                  }}
                  maxLength={15}
                  keyboardType={"number-pad"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.Enter_Salary_How[config.language]}
                />
              </View>
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.Black,
                }}
              ></View>
              {/* ===============for salary======= */}
              <Text style={styles.Labeltxt}>
                {Lang_chg.Note[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={{ width: "8%" }}>
                  <Image
                    style={{
                      width: (mobileW * 5) / 100,
                      height: (mobileW * 5) / 100,
                      resizeMode: "contain",
                      marginTop: (mobileH * 1.1) / 100,
                    }}
                    source={localimag.NotePen}
                  ></Image>
                </View>
                <TextInput
                  value={"" + this.state.note + ""}
                  style={[
                    styles.TextInputStyle,
                    { height: 120, textAlignVertical: "top" },
                  ]}
                  ref={(input) => {
                    this.textinput = input;
                  }}
                  onChangeText={(txt) => {
                    this.setState({ note: txt });
                  }}
                  maxLength={250}
                  keyboardType={"default"}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.Note[config.language]}
                  multiline={true}
                />
              </View>
              <View
                style={{
                  width: "100%",
                  alignSelf: "center",
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.Black,
                }}
              ></View>

              {/* ==============================for button text============== */}
              <TouchableOpacity
                // onPress={() => this.props.navigation.navigate('TransferPrice')}
                activeOpacity={0.7}
              >
                <LinearGradient
                  style={[
                    styles.LinearButton,
                    { marginTop: (mobileH * 6) / 100 },
                  ]}
                  start={{ x: 1, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
                >
                  <Text style={styles.Buttontxt}>
                    {Lang_chg.Send[config.language]}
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
  view1: {
    backgroundColor: Colors.back_color,
    height: (mobileH * 8) / 100,
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    alignItems: "center",
  },
  TextInputStyle: {
    width: "94%",
    color: Colors.black_color,
    justifyContent: "center",
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 2) / 100,
    // backgroundColor:'red'
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 88) / 100,
    alignSelf: "center",
    justifyContent: "center",
    // alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
  },
  LinearButton: {
    width: (mobileW * 90) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileW * 6) / 100,
  },
});
