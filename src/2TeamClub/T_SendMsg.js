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
const Comments_data = [
  {
    //   'profile_image':require('../icons/Dollar-icon.png'),

    status: 0,
    read_status: 0,
    user_name: "William Doe",
    time: "10:00 AM",
    message: "Sure",
    Likes: "2 Likes",
    Comments: "3 Comments",
    st: "open",
  },
  {
    // 'profile_image':require('../icons/Dollar-icon.png'),
    status: 1,
    user_name: "Benjamin Smiith",
    time: "10:01 AM",
    message:
      "Hello! I will come within time,\ncould you please send your address",
    Likes: "2 Likes",
    Comments: "3 Comments",
  },

  {
    //'profile_image':require('../icons/img_30.jpg'),
    status: 0,
    read_status: 0,
    user_name: "Darke Sawn",
    time: "10:00 AM",
    message:
      "Hello! I will come within time,\ncould you please send your address",
    Likes: "3 Likes",
    Comments: "7 Comments",
  },
  {
    //   'profile_image':require('../icons/Dollar-icon.png'),
    status: 1,
    user_name: "Caleb Klein",
    time: "4:30 PM",
    message: "Thank you",
    Likes: "4 Likes",
    Comments: "5 Comments",
    // st: 'open'
  },
];
export default class T_SendMsg extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      acceptStatus: false,
      FlatelistData: [
        {
          id: 0,
          Image: localimag.BankPinkIcon,
          Name: "Michael Alexander",
          Email: "Michaelalex@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.CreamClr,
          navigation: "top",
        },
        {
          id: 2,
          Image: localimag.Calender,
          Name: "James William",
          Email: "James12@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Purple,
          navigation: "event",
        },
        {
          id: 3,
          Image: localimag.Requirement,
          Name: "Michael Alexander",
          Email: "Michaelalex@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Blue,
          navigation: "suppliers",
        },
        {
          id: 4,
          Image: localimag.Requirement,
          Name: "James William",
          Email: "James12@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Blue,
          navigation: "suppliers",
        },
        {
          id: 5,
          Image: localimag.Requirement,
          Name: "Michael Alexander",
          Email: "Michaelalex@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Blue,
          navigation: "suppliers",
        },
        {
          id: 6,
          Image: localimag.Requirement,
          Name: "James William",
          Email: "James12@gmail.com",
          Number: "+61 6372873889",
          BorderColor: Colors.Blue,
          navigation: "suppliers",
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
              alignItems: "center",
              justifyContent: "center",
              width: mobileW,
            }}
          >
            <View
              style={{
                width: (mobileW * 92) / 100,
                alignSelf: "center",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  this.props.navigation.goBack();
                }}
                style={{ width: "5%" }}
              >
                <Image
                  source={localimag.BackArrow}
                  resizeMode="cover"
                  style={{
                    tintColor: Colors.whiteColor,
                    width: (mobileW * 4.5) / 100,
                    height: (mobileW * 4.5) / 100,
                    alignSelf: "center",
                  }}
                ></Image>
              </TouchableOpacity>

              <TouchableOpacity style={{ width: "18%", alignItems: "center" }}>
                <Image
                  source={localimag.Boy2}
                  resizeMode="cover"
                  style={{
                    backgroundColor: Colors.whiteColor,
                    borderRadius: (mobileW * 12) / 100,
                    width: (mobileW * 12) / 100,
                    height: (mobileW * 12) / 100,
                  }}
                ></Image>
              </TouchableOpacity>

              <View style={{ width: "70%", alignSelf: "center" }}>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    color: Colors.whiteColor,
                    fontSize: (mobileW * 4.5) / 100,
                  }}
                >
                  Isabella Smith
                </Text>
              </View>

              <TouchableOpacity style={{ width: "5%" }}>
                <Image
                  source={localimag.dots}
                  resizeMode="cover"
                  style={{
                    width: (mobileW * 4.5) / 100,
                    height: (mobileW * 4.5) / 100,
                    alignSelf: "center",
                  }}
                ></Image>
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              alignItems: "center",
              borderTopRightRadius: (mobileW * 4) / 100,
              borderTopLeftRadius: (mobileW * 4) / 100,
              backgroundColor: Colors.whiteColor,
            }}
          >
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                width: mobileW,
                height: mobileH,
              }}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.RecruiterView}>
                <View style={styles.RecruiterView1}>
                  <Text style={styles.Nametxt}>
                    {Lang_chg.HelloMichael[config.language]} {"$29"} (
                    {Lang_chg.CostFee[config.language]})
                  </Text>

                  {/* ----------button---------- */}
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: (mobileH * 1.2) / 100,
                      alignSelf: "center",
                      width: (mobileW * 85) / 100,
                    }}
                  >
                    {this.state.acceptStatus == false ? (
                      <TouchableOpacity
                        onPress={() => this.setState({ acceptStatus: true })}
                        style={[
                          styles.RejectBox,
                          {
                            borderColor: Colors.Greentxt,
                            backgroundColor: Colors.LightGreen,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.AcceptRejecttxt,
                            { color: Colors.Greentxt },
                          ]}
                        >
                          {Lang_chg.Accept[config.language]}
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <View
                        style={{
                          paddingHorizontal: (mobileW * 1) / 100,
                          paddingVertical: (mobileH * 0.8) / 100,
                        }}
                      >
                        <Text
                          style={[
                            styles.AcceptRejecttxt,
                            { color: Colors.Greentxt },
                          ]}
                        >
                          {Lang_chg.Accepted[config.language]}
                        </Text>
                      </View>
                    )}
                    {this.state.acceptStatus == false && (
                      <View
                        style={[
                          styles.RejectBox,
                          {
                            borderColor: Colors.Greentxt,
                            backgroundColor: Colors.LightGreen,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.AcceptRejecttxt,
                            { color: Colors.Greentxt },
                          ]}
                        >
                          {Lang_chg.CounterOffer[config.language]}
                        </Text>
                      </View>
                    )}
                    {this.state.acceptStatus == false && (
                      <View
                        style={[
                          styles.RejectBox,
                          {
                            borderColor: Colors.Red1,
                            backgroundColor: Colors.LightRed1,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.AcceptRejecttxt,
                            { color: Colors.Red1 },
                          ]}
                        >
                          {Lang_chg.Reject[config.language]}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </View>
              {/* --------------chat start----------- */}
              {this.state.acceptStatus == true && (
                <View
                  style={{
                    paddingTop: (mobileW * 5) / 100,
                    paddingHorizontal: (mobileW * 2) / 100,
                  }}
                >
                  <FlatList
                    data={Comments_data}
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={{
                      paddingBottom: (mobileW * 20) / 100,
                    }}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                      <View
                        style={[
                          item.status == 1
                            ? styles.rightcardView
                            : styles.leftcardView,
                          {
                            width:
                              item.st == "open"
                                ? (mobileW * 31) / 100
                                : (mobileW * 70) / 100,
                          },
                        ]}
                      >
                        <View
                          style={[
                            item.status == 1
                              ? styles.rightcard
                              : styles.leftcard,
                            { flexDirection: "row" },
                          ]}
                        >
                          <Text
                            style={{
                              width: "100%",
                              fontSize: (mobileW * 3.2) / 100,
                              textAlignVertical: "top",
                              fontFamily: Font.FontSemiBold,
                              color:
                                item.status == 1
                                  ? Colors.greyColor
                                  : Colors.whiteColor,
                            }}
                          >
                            {item.message}
                          </Text>

                          {item.read_status == 1 && (
                            <View
                              style={{
                                width: "10%",
                                justifyContent: "flex-end",
                                alignItems: "flex-end",
                                alignSelf: "flex-end",
                              }}
                            >
                              <Image
                                style={{
                                  width: (mobileW * 5) / 100,
                                  height: (mobileW * 5) / 100,
                                }}
                                resizeMode="contain"
                                source={localimag.shareapp}
                                //  pin
                              />
                            </View>
                          )}
                          {/* <View>
                                <Image style={{width:mobileW*15/100, height:mobileW*15/100}} source={localimag.Birthday_girl_img}></Image>
                                </View> */}
                        </View>
                        {/* <View>
                                <Image style={{width:mobileW*15/100, height:mobileW*15/100}} source={localimag.Birthday_girl_img}></Image>
                                </View> */}
                        <Text
                          style={{
                            fontSize: (mobileW * 2.3) / 100,
                            paddingTop: (mobileW * 1) / 100,
                            textAlign: item.status == 1 ? "right" : "left",
                            fontFamily: Font.FontMedium,
                            color: Colors.greyColor,
                          }}
                        >
                          {item.time}
                        </Text>
                      </View>
                    )}
                  />
                </View>
              )}
              {/* --------------chat end----------- */}
              <View
                style={{
                  height: (mobileW * 15) / 100,
                  flexDirection: "row",
                  justifyContent: "space-around",
                  bottom: 80,
                  position: "absolute",
                  alignSelf: "center",
                  width: (mobileW * 100) / 100,
                }}
              >
                {/* type something text box strat */}
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignSelf: "center",
                    width: (mobileW * 90) / 100,
                    backgroundColor: Colors.whiteColor,
                    borderTopLeftRadius: (mobileW * 8) / 100,
                    borderTopRightRadius: (mobileW * 8) / 100,
                    alignItems: "center",
                  }}
                >
                  {/* <View style={{ width: mobileW * 15 / 100, alignItems: 'center' }}>
                                    <Image source={localimag.Albania}
                                        resizeMode='cover'
                                        style={{
                                            width: mobileW * 12 / 100,
                                            height: mobileW * 12 / 100,
                                        }}>
                                    </Image>
                                </View> */}
                  <View
                    style={{
                      // marginBottom: mobileH * 1.2 / 100,
                      width: (mobileW * 78) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      height: (mobileH * 6) / 100,
                      borderRadius: (mobileW * 10) / 100,
                      backgroundColor: Colors.Grey4,
                      borderWidth: 0.8,
                      borderColor: Colors.Grey4,
                    }}
                  >
                    {/* search text input  */}
                    <TextInput
                      keyboardType="default"
                      returnKeyType="done"
                      onChangeText={(value) => {
                        this.setState({ search: value });
                      }}
                      maxLength={50}
                      style={{
                        color: Colors.black_color,
                        width: (mobileW * 65) / 100,
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontMedium,
                        alignSelf: "center",
                        paddingVertical: (mobileW * 3) / 100,
                      }}
                      placeholder={Lang_chg.type_something_txt[config.language]}
                      placeholderTextColor={Colors.Grey5}
                      //value={"" + this.state.search + ""}
                    ></TextInput>
                  </View>
                  <View
                    style={{
                      width: (mobileW * 10) / 100,
                      alignItems: "center",
                    }}
                  >
                    <Image
                      source={localimag.sendIcon}
                      resizeMode="cover"
                      style={{
                        width: (mobileW * 12) / 100,
                        height: (mobileW * 12) / 100,
                      }}
                    ></Image>
                  </View>
                </View>
                {/* type something text box end */}
              </View>
            </KeyboardAwareScrollView>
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
    width: (mobileW * 94) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginTop: (mobileW * 2) / 100,
    alignSelf: "center",
  },
  RecruiterView1: {
    width: (mobileW * 84) / 100,
  },
  Nametxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 2.9) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.6) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 0.8) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderWidth: 1,
    marginRight: (mobileW * 2) / 100,
  },
  AcceptRejecttxt: {
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
  },
  card: {
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 1, height: 1 },
    shadowColor: "#000",
    backgroundColor: Colors.whiteColor,
    alignSelf: "center",
    marginBottom: 5,
    width: (mobileW * 94) / 100,
    marginHorizontal: (mobileW * 2) / 100,
    backgroundColor: Colors.whiteColor,
    paddingVertical: (mobileW * 2) / 100,
    paddingHorizontal: (mobileW * 1) / 100,
    marginTop: (mobileH * 1) / 100,
    borderRadius: (mobileW * 1) / 100,
  },
  rightcardView: {
    alignSelf: "flex-end",
    marginBottom: 5,
    width: (mobileW * 65) / 100,
    paddingVertical: (mobileW * 1) / 100,
    paddingHorizontal: (mobileW * 2) / 100,
  },
  leftcardView: {
    alignSelf: "flex-start",
    marginBottom: 5,
    width: (mobileW * 65) / 100,
    paddingVertical: (mobileW * 1) / 100,
    paddingHorizontal: (mobileW * 2) / 100,
  },
  rightcard: {
    backgroundColor: "#E9E7E8",
    paddingHorizontal: (mobileW * 3) / 100,
    width: "100%",
    justifyContent: "flex-start",
    paddingVertical: (mobileW * 2) / 100,
    marginTop: (mobileH * 1) / 100,
    borderTopLeftRadius: (mobileW * 10) / 100,
    borderTopRightRadius: (mobileW * 10) / 100,
    borderBottomLeftRadius: (mobileW * 10) / 100,
  },
  leftcard: {
    backgroundColor: "#80B141",
    paddingHorizontal: (mobileW * 3) / 100,
    width: "100%",
    justifyContent: "flex-start",
    paddingVertical: (mobileW * 2) / 100,
    marginTop: (mobileH * 1) / 100,
    borderTopLeftRadius: (mobileW * 10) / 100,
    borderTopRightRadius: (mobileW * 10) / 100,
    borderBottomRightRadius: (mobileW * 10) / 100,
  },
});
