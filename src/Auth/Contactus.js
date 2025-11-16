import React, { useEffect, useState } from "react";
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
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LinearGradient from "react-native-linear-gradient";
export default function Contactus(props) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [user_id, setUserId] = useState("");

  useEffect(() => {
    consolepro.consolelog("I am in useEffect");
    setUserProfile();
  }, []);
  //-----------set user profile details from local------------------------
  const setUserProfile = async () => {
    let result = await localStorage.getItemObject("user_arr");
    console.log("result", result);
    if (result != null) {
      setName(result.name);
      setEmail(result.email);
      setUserId(result.user_id);
      // setUserId=result.user_id;
      // setEmail=result.email;
    }
  };
  //------------submit btn------------//
  const submitBtn = () => {
    consolepro.consolelog("I am in submit btn");

    // const [ user_id, name, email, message ] = useState([]);
    // consolepro.consolelog([ user_id, name, email, message ])
    //  var user_id=user_id;
    //  var name=name;
    //  var email=email;
    //  var message=message;
    consolepro.consolelog({ name, message, email, user_id });
    //  return false
    //------------------name===================
    if (name.trim().length <= 0) {
      msgProvider.toast(msgText.emptyName[config.language], "center");
      return false;
    }

    //===========email============================
    if (email.length <= 0) {
      msgProvider.toast(msgText.emptyEmail[config.language], "center");
      return false;
    }
    var emailvalidation = config.emailvalidation;
    if (emailvalidation.test(email) !== true) {
      msgProvider.toast(msgText.validEmail[config.language], "center");
      return false;
    }

    //-----------------------message--------------
    if (message.trim().length <= 0) {
      msgProvider.toast(msgText.emptyContactMessage[config.language], "center");
      return false;
    }

    let url = config.baseURL + "new_contact_us.php";
    var data = new FormData();
    data.append("user_id", user_id);
    data.append("name", name.trim());
    data.append("email", email);
    data.append("message", message.trim());

    consolepro.consolelog("data", data);
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        if (obj.success == "true") {
          setTimeout(() => {
            msgProvider.toast(obj.msg[config.language], "center");
            props.navigation.goBack();
          }, 300);

          return false;
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == "0"
          ) {
            config.checkUserDeactivate(props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false
            );
            return false;
          }, 300);
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
      });
  };
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        hidden={false}
        // backgroundColor={Colors.back_color}
        translucent={false}
        barStyle="dark-content"
        networkActivityIndicatorVisible={true}
      />
      <View
        style={{
          alignSelf: "center",
          backgroundColor: Colors.theme_color,
          width: (mobileW * 100) / 100,
        }}
      >
        <View
          style={{
            alignSelf: "center",
            backgroundColor: Colors.theme_color,
            width: (mobileW * 90) / 100,
            flexDirection: "row",
            paddingVertical: (mobileW * 3) / 100,
            marginTop: (mobileW * 2) / 100,
          }}
        >
          <TouchableOpacity
            onPress={() => {
              props.navigation.goBack();
            }}
            style={{ width: (mobileW * 10) / 100 }}
          >
            <Image
              style={{
                height: (mobileW * 5) / 100,
                width: (mobileW * 5) / 100,
              }}
              source={localimag.back}
            ></Image>
          </TouchableOpacity>
          <View style={{ width: (mobileW * 70) / 100 }}>
            <Text
              style={{
                color: Colors.white_color,
                fontFamily: Font.FontSemiBold,
                fontSize: (mobileW * 4.5) / 100,
                textAlign: "center",
              }}
            >
              {Lang_chg.Contactus[config.language]}
            </Text>
          </View>
          <View style={{ width: (mobileW * 10) / 100 }}></View>
        </View>
        <View
          style={{
            alignSelf: "center",
            marginTop: (mobileW * 1) / 100,
            backgroundColor: Colors.whiteColor,
            width: (mobileW * 100) / 100,
            borderTopLeftRadius: (mobileW * 5) / 100,
            borderTopRightRadius: (mobileW * 5) / 100,
          }}
        >
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ width: mobileW, height: mobileH }}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                backgroundColor: Colors.whiteColor,
              }}
            >
              {/* name start */}
              <Text
                style={{
                  fontFamily: Font.FontSemiBold,
                  fontSize: (mobileW * 3.5) / 100,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 10) / 100,
                  marginLeft: (mobileW * 2) / 100,
                }}
              >
                {Lang_chg.Name[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={styles.ImageView}>
                  <Image
                    style={{ width: 16, height: 16 }}
                    source={localimag.UserIcon}
                  ></Image>
                </View>
                <TextInput
                  style={styles.textInputView}
                  onChangeText={(txt) => {
                    setName(txt);
                  }}
                  maxLength={50}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  value={name}
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enterName[config.language]}
                />
              </View>
              {/* email start */}
              <Text
                style={{
                  fontFamily: Font.FontSemiBold,
                  fontSize: (mobileW * 3.5) / 100,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 5) / 100,
                  marginLeft: (mobileW * 2) / 100,
                }}
              >
                {Lang_chg.email_txt[config.language]}
              </Text>
              <View style={styles.ViewText}>
                <View style={styles.ImageView}>
                  <Image
                    style={{ width: 16, height: 16 }}
                    source={localimag.MailIcon}
                  ></Image>
                </View>
                <TextInput
                  style={styles.textInputView}
                  onChangeText={(txt) => {
                    setEmail(txt);
                  }}
                  maxLength={50}
                  returnKeyLabel="done"
                  returnKeyType="done"
                  keyboardType="email-address"
                  value={email}
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.GreyPlaceholder}
                  placeholder={Lang_chg.enteremail[config.language]}
                />
              </View>
              {/* message */}
              <Text
                style={{
                  fontFamily: Font.FontSemiBold,
                  fontSize: (mobileW * 3.5) / 100,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 5) / 100,
                  marginLeft: (mobileW * 2) / 100,
                }}
              >
                {Lang_chg.message[config.language]}
              </Text>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  borderRadius: 7,
                  flexDirection: "row",
                  marginTop: (mobileH * 1.5) / 100,
                  marginLeft: (mobileW * 3) / 100,
                }}
              >
                <View
                  style={{
                    width: (mobileW * 8) / 100,
                    marginTop:
                      Platform.OS == "android"
                        ? (mobileH * 1.5) / 100
                        : Font.NoteIosMarginTop,
                  }}
                >
                  <Image
                    style={{ width: 16, height: 16, resizeMode: "contain" }}
                    source={localimag.NotePen}
                  ></Image>
                </View>
                <TextInput
                  style={{
                    width: (mobileW * 75) / 100,
                    fontSize: Font.placeholdersize,
                    fontFamily: Font.placeholderstyle,
                    //marginLeft: mobileW * 2 / 100,
                    height: 100,
                    textAlignVertical: "top",
                    color: Colors.black_color,
                  }}
                  multiline={true}
                  maxLength={250}
                  placeholderTextColor={Colors.placeholder_color}
                  placeholder={Lang_chg.entermsg[config.language]}
                  keyboardType="default"
                  returnKeyLabel="done"
                  returnKeyType="done"
                  // ref={(input) => { this.mobilefield = input; }}
                  onSubmitEditing={() => {}}
                  // onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                  onChangeText={(txt) => {
                    setMessage(txt);
                  }}
                />
              </View>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: "center",
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.greyColor,
                }}
              ></View>
              {/* ----------button---------- */}

              <TouchableOpacity
                style={{
                  alignItems: "center",
                  alignSelf: "center",
                  marginTop: (mobileW * 20) / 100,
                }}
                activeOpacity={0.7}
                onPress={() => {
                  submitBtn();
                }}
              >
                <LinearGradient
                  style={{
                    width: (mobileW * 86) / 100,
                    paddingVertical: (mobileH * 2) / 100,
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
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.whiteColor,
                    }}
                  >
                    {Lang_chg.submit_txt[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </KeyboardAwareScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.back_color,
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    borderBottomColor: Colors.greyColor,
    borderBottomWidth: 1,
    alignSelf: "center",
    marginTop: (mobileW * 1) / 100,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: (mobileW * 1) / 100,
    borderRadius: (mobileW * 2.5) / 100,
    //padding: mobileW * 0.2 / 100,
    backgroundColor: "#fff",
  },
  textInputView: {
    width: "85%",
    backgroundColor: Colors.whiteColor,
    justifyContent: "center",
    paddingLeft: (mobileW * 0.5) / 100,
    alignSelf: "center",
    fontSize: Font.placeholdersize,
    borderRadius: (mobileW * 2) / 100,
    fontFamily: Font.placeholderstyle,
    paddingVertical: (mobileW * 1.5) / 100,
    color: Colors.black_color,
  },
  ImageView: {
    paddingVertical: (mobileW * 2) / 100,
    width: "8%",
    justifyContent: "center",
  },
});
