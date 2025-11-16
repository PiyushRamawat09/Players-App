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
  config,
  Cameragallery,
  firebaseprovider,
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
} from "./Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { FlatList } from "react-native-gesture-handler";
import LinearGradient from "react-native-linear-gradient";
import { color } from "react-native-reanimated";
import { colors } from "react-native-elements";

export default class Nationality extends Component {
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
          flag: localimag.Andorra,
          status: false,
        },
      ],
      nationality_arr: "",
      user_id: "",
      nationality_id: "",
      nationality: "",
    };
  }

  async componentDidMount() {
    let result = await localStorage.getItemString("user_id");
    if (result != null) {
      this.setState({ user_id: result });
    }
    this.getnationalityArr();
  }

  getnationalityArr = async () => {
    let url =
      config.baseURL + "get_nationality.php?user_id=" + this.state.user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.nationality_arr;
          if (data != "NA") {
            this.setState({ nationality_arr: obj.nationality_arr });
          } else {
            this.setState({ nationality_arr: "NA" });
          }
        } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          return false;
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
    // }
    // else {
    //     consolepro.consolelog('if blood_arr not NA', global.blood_arr);
    //     this.setState({blood_arr:global.blood_arr})

    // }
  };

  // ----------ChooseLanguage-----------
  ChooseLanguage = (item, index) => {
    let data1 = this.state.nationality_arr;
    let nationality = "";
    let nationality_id = "";

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    data1[index].status = true;
    nationality = data1[index].nationality_name;
    nationality_id = data1[index].nationality_id;
    this.setState({
      nationality_arr: data1,
      nationality_id: data1[index].nationality_id,
      nationality: data1[index].nationality_name,
    });

    signup_json.nationality_id = nationality_id;
    signup_json.nationality = nationality;

    this.props.navigation.goBack();
  };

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
              alignItems: "center",
              width: mobileW,
            }}
          >
            <TouchableOpacity
              style={{
                width: (mobileW * 14) / 100,
                height: (mobileW * 9) / 100,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: (mobileW * 4.5) / 100,
              }}
              onPress={() => this.props.navigation.goBack()}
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
                width: (mobileW * 74) / 100,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                }}
              >
                {Lang_chg.Nationality[config.language]}
              </Text>
            </View>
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
            <View
              style={{
                marginTop: (mobileH * 3.5) / 100,
                // marginBottom: mobileH * 1.2 / 100,
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                height: (mobileH * 6) / 100,
                borderRadius: (mobileW * 7) / 100,
                borderColor: Colors.Grey2,
                borderWidth: (mobileW * 0.1) / 100,
                backgroundColor: Colors.whiteColor,
              }}
            >
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  resizeMode="contain"
                  style={{
                    paddingLeft: (mobileW * 6) / 100,
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                  }}
                  source={localimag.SearchIcon}
                ></Image>
              </View>
              <TextInput
                keyboardType="default"
                returnKeyType="done"
                // onChangeText={(txt) => { this.search(txt, 1) }}
                maxLength={50}
                style={{
                  color: Colors.black_color,
                  width: (mobileW * 75) / 100,
                  fontSize: (mobileW * 3.75) / 100,
                  fontFamily: Font.FontMedium,
                }}
                placeholder={Lang_chg.SearchText[config.language]}
                placeholderTextColor={Colors.placeholder_color}
                //value={"" + this.state.search + ""}
              ></TextInput>
            </View>

            <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
              {this.state.nationality_arr != "NA" ? (
                <FlatList
                  data={this.state.nationality_arr}
                  contentContainerStyle={{ marginBottom: (mobileH * 5) / 100 }}
                  renderItem={({ item, index }) => (
                    <View>
                      <TouchableOpacity
                        onPress={() => this.ChooseLanguage(item, index)}
                        style={styles.ComomFlexDirection}
                      >
                        <Image
                          source={{ uri: config.img_url + item.image }}
                          resizeMode="contain"
                          style={styles.FlagImage}
                        />
                        <View style={styles.justifyContentStyle}>
                          <Text style={styles.language}>
                            {item.nationality_name}
                          </Text>
                          {item.status == true && (
                            <Image
                              source={localimag.Greencheck}
                              resizeMode="contain"
                              style={styles.Check}
                            />
                          )}
                        </View>
                      </TouchableOpacity>
                      <View style={styles.BottomLine}></View>
                    </View>
                  )}
                />
              ) : (
                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                >
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontRegular,
                      color: Colors.black_color,
                      marginLeft: (mobileW * 3.5) / 100,
                    }}
                  >
                    {Lang_chg.nonationality}
                  </Text>
                </View>
              )}
            </View>
          </KeyboardAwareScrollView>

          {/* ----------button---------- */}
          <View
            style={{
              alignItems: "center",
              alignSelf: "center",
              marginTop: (mobileH * 4) / 100,
            }}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                this.props.navigation.navigate("OtpVerification");
              }}
            >
              <LinearGradient
                style={styles.LinearButton}
                start={{ x: 1, y: 0 }}
                end={{ x: 1, y: 1 }}
                colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
              >
                <Text style={styles.Buttontxt}>
                  {Lang_chg.Continue[config.language]}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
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
  TopImage: {
    height: (mobileW * 65) / 100,
    width: (mobileW * 65) / 100,
    alignSelf: "center",
  },
  ChooseLanguagetxt: {
    fontSize: (mobileW * 6) / 100,
    fontFamily: Font.FontBold,
    color: Colors.blackText,
  },
  FlagImage: {
    height: (mobileW * 6) / 100,
    width: (mobileW * 6) / 100,
  },
  Check: {
    height: (mobileW * 4) / 100,
    width: (mobileW * 4) / 100,
    marginTop: (mobileW * 0.8) / 100,
  },
  language: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.black_color,
    marginLeft: (mobileW * 2.5) / 100,
  },
  BottomLine: {
    borderBottomWidth: (mobileW * 0.15) / 100,
    borderBottomColor: Colors.greyBottomBorder,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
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
});
