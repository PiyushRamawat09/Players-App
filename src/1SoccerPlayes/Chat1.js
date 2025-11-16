import React, { Component } from "react";
import {
  FlatList,
  Text,
  Modal,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Image,
  Keyboard,
  TextInput,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import {
  Colors,
  Font,
  localimag,
  mobileH,
  config,
  mobileW,
  consolepro,
  Lang_chg,
} from "../Provider/utilslib/Utils";
const Comments_data = [
  {
    //   'profile_image':require('../icons/Dollar-icon.png'),

    status: 0,
    read_status: 0,
    user_name: "William Doe",
    time: " Today at 03:15 AM",
    message: "Sure",
    Likes: "2 Likes",
    Comments: "3 Comments",
    st: "open",
  },
  {
    // 'profile_image':require('../icons/Dollar-icon.png'),
    status: 1,
    user_name: "Benjamin Smiith",
    time: "Today at 3:00 PM",
    message: "Hello! I will come within time.",
    Likes: "2 Likes",
    Comments: "3 Comments",
  },

  {
    //'profile_image':require('../icons/img_30.jpg'),
    status: 0,
    read_status: 0,
    user_name: "Darke Sawn",
    time: "20-Nov-22, 10:56 AM",
    message: "Hello! I will come within time.",
    Likes: "3 Likes",
    Comments: "7 Comments",
  },
  {
    //   'profile_image':require('../icons/Dollar-icon.png'),
    status: 1,

    user_name: "Caleb Klein",
    time: "Today at 4:30 PM",
    message: "Thank you",
    Likes: "4 Likes",
    Comments: "5 Comments",
    // st: 'open'
  },
];
export default class ChatDemo extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      msg: "",
      chat_popup: false,
      camera_gallery: false,
    };
  }

  Sharebtn = () => {
    Keyboard.dismiss();
    consolepro.consolelog("iamhere");
    let { msg } = this.state;
    consolepro.consolelog({ msg });
  };

  render() {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
        <SafeAreaView
          style={{ backgroundColor: Colors.statusbarcolor, flex: 0 }}
        />
        <StatusBar
          barStyle="dark-content"
          backgroundColor={Colors.whiteColor}
          hidden={false}
          translucent={false}
          networkActivityIndicatorVisible={true}
        />

        {/* <Modal
          animationType="slide"
          transparent
          visible={this.state.chat_popup}
          onRequestClose={() => {
          }}>

          <View

            style={{
              flex: 1,

              backgroundColor: '#00000090',
              alignItems: 'center',
              justifyContent: 'flex-end',
              borderRadius: 0,
              paddingBottom: mobileH * 2 / 100

            }}>
            <SafeAreaView style={{ flex: 0 , }} />
            <View style={{ backgroundColor: Colors.whiteColor, alignItems: 'center', width: '88%', borderRadius: 15, paddingVertical: mobileH * 1 / 100 }}>
              <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{ paddingVertical: mobileH * 1.3 / 100, width: '100%', alignItems: 'center', borderBottomColor: Colors.whiteColor, borderBottomWidth: 1 }}>
                <Text style={{ fontSize: mobileW * 4 / 100, fontFamily: Font.FontMedium, color: Colors.black_color }}>{Lang_chg.select_option_txt[config.language]}</Text>
              </TouchableOpacity>
              <View style={styles.lineview} />

              <TouchableOpacity activeOpacity={1} onPress={() => { this.setState({ chat_popup: false }) 
              // this.props.navigation.navigate('ReportChat')
             }}
               style={{ paddingVertical: mobileH * 1.3 / 100, width: '100%', alignItems: 'center', borderBottomColor: Colors.whiteColor, borderBottomWidth: 1 }}>
                <Text style={{ fontSize: mobileW * 4 / 100, fontFamily: Font.FontMedium, color: Colors.app_border_color }}>{Lang_chg.clear_chat_txt[config.language]}</Text>
              </TouchableOpacity>
              <View style={styles.lineview} />

              <TouchableOpacity activeOpacity={1} onPress={() => { this.setState({ chat_popup: false }), this.props.navigation.navigate('ReportChat') }} style={{ paddingVertical: mobileH * 1.3 / 100, width: '100%', alignItems: 'center', borderBottomColor: Colors.whiteColor, borderBottomWidth: 1 }}>
                <Text style={{ fontSize: mobileW * 4 / 100, fontFamily: Font.FontMedium, color: Colors.app_border_color }}>{Lang_chg.report_txt[config.language]}</Text>
              </TouchableOpacity>
              <View style={styles.lineview} />

              <TouchableOpacity activeOpacity={1} onPress={() => { this.setState({ chat_popup: false })
              // , this.props.navigation.navigate('ReportChat')
               }} style={{ paddingVertical: mobileH * 1.3 / 100, width: '100%', alignItems: 'center', borderBottomColor: Colors.whiteColor, borderBottomWidth: 1 }}>
                <Text style={{ fontSize: mobileW * 4 / 100, fontFamily: Font.FontMedium, color: Colors.app_border_color }}>{Lang_chg.block_txt[config.language]}</Text>
              </TouchableOpacity>

            </View>

            <View style={{ backgroundColor: Colors.whiteColor, alignItems: 'center', width: '88%', borderRadius: 15, marginTop: mobileH * 2 / 100, marginBottom: 10 }}>
              <TouchableOpacity activeOpacity={1} style={{
                backgroundColor: Colors.whiteColor,
                alignItems: 'center', width: '100%', borderRadius: 15,
                backgroundColor: '',
              }} onPress={() => {
                this.setState({ popup: false })

              }}>

                <TouchableOpacity onPress={() => this.setState({ chat_popup: false })} style={{ paddingVertical: mobileH * 2.5 / 100, backgroundColor: Colors.whiteColor, width: '100%', alignItems: 'center',borderRadius: 15, }}>
                  <Text style={{ fontSize: mobileW * 4.3 / 100, fontFamily: Font.FontMedium, color: Colors.redColor }}>{Lang_chg.cancel_txt[config.language]}</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            </View>

          </View>

        </Modal> */}

        {/* <Modal
          animationType="slide"
          transparent
          visible={this.state.camera_gallery}
          onRequestClose={() => {
          }}>

          <View

            style={{
              flex: 1,
              backgroundColor: '#00000090',
              alignItems: 'center',
              justifyContent: 'flex-end',
              borderRadius: 0,
              paddingBottom: mobileH * 2 / 100

            }}>
            <SafeAreaView style={{ flex: 0 }} />
            <View style={{
              backgroundColor: Colors.whiteColor,
              alignItems: 'center', width: '95%',
              borderRadius: mobileW * 7 / 100,
            }}>
              <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{ paddingVertical: mobileH * 1.5 / 100, width: '100%', alignItems: 'center', borderBottomColor: Colors.GreyBorder, borderBottomWidth: 1 }}>
                <Text style={{
                  fontSize: mobileW * 4 / 100,
                  fontFamily: Font.FontMedium,
                  color: Colors.black
                }}>{Lang_chg.select_option_txt[config.language]}</Text>
              </TouchableOpacity>


              <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                paddingVertical: mobileH * 1.5 / 100,
                width: '100%',
                alignItems: 'center',
                borderBottomColor: Colors.app_border_color, borderBottomWidth: 0.3
              }}>
                <Text style={{
                  fontSize: mobileW * 4 / 100,
                  fontFamily: Font.FontMedium,
                  color: Colors.dark_gray
                }}>{Lang_chg.MediaCamera[config.language]}</Text>
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={1} onPress={() => { }} style={{
                paddingVertical: mobileH * 1.5 / 100,
                width: '100%', alignItems: 'center',
              }}>
                <Text style={{
                  fontSize: mobileW * 4 / 100,
                  fontFamily: Font.FontMedium, color: Colors.greyColor
                }}>{Lang_chg.MediaCamera[config.language]}</Text>
              </TouchableOpacity>




            </View>

            <View style={{
              backgroundColor: Colors.whiteColor,
              alignItems: 'center', width: '95%',
              borderRadius: 15,
              marginTop: mobileH * 2 / 100,
              marginBottom: 10
            }}>
              <TouchableOpacity activeOpacity={1} style={{
                backgroundColor: Colors.whiteColor,
                alignItems: 'center',
                width: '100%',
                borderRadius: mobileW * 6 / 100,
                backgroundColor: '',
              }} onPress={() => {
                this.setState({ popup: false })

              }}>

                <TouchableOpacity onPress={() => this.setState({ camera_gallery: false })} style={{ paddingVertical: mobileH * 1.8 / 100, width: '100%', alignItems: 'center' }}>
                  <Text style={{ fontSize: mobileW * 4.5 / 100, fontFamily: Font.FontMedium, color: Colors.redColor }}>{Lang_chg.cancel_txt[config.language]}</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            </View>

          </View>

        </Modal> */}

        {/* =======================header========== */}
        <View style={styles.header_view}>
          <LinearGradient
            colors={[Colors.theme_color, Colors.theme_color]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{
              height: (mobileH * 11) / 100,
              width: (mobileW * 100) / 100,
              alignSelf: "center",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View style={styles.backIcon}>
              <TouchableOpacity
                style={{}}
                onPress={() => this.props.navigation.goBack()}
              >
                <Image
                  style={{
                    width: (mobileW * 4.5) / 100,
                    height: (mobileW * 4.5) / 100,
                  }}
                  resizeMode="contain"
                  source={localimag.back}
                ></Image>
              </TouchableOpacity>
            </View>
            <View
              style={{
                width: (mobileW * 10) / 100,
                height: (mobileW * 10) / 100,
                backgroundColor: "white",
                borderColor: Colors.whiteColor,
                borderRadius: (mobileW * 25) / 100,
                alignItems: "center",
                alignSelf: "center",
                justifyContent: "center",
              }}
            >
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 6) / 100,
                  height: (mobileW * 6) / 100,
                  borderRadius: (mobileW * 15) / 100,
                }}
                source={localimag.Atletico_Madrid_2017_logo4}
              ></Image>
            </View>

            <View>
              <View style={styles.headerText}>
                <Text
                  style={{
                    width: (mobileW * 60) / 100,
                    fontSize: (mobileW * 4.5) / 100,
                    color: Colors.whiteColor,
                    fontFamily: Font.FontMedium,
                    paddingLeft: (mobileW * 2) / 100,
                  }}
                >
                  Atlético Madrid
                </Text>
                {/* <Text style={{ width: mobileW * 60 / 100, fontSize: mobileW * 3.5 / 100, color: Colors.whiteColor, fontFamily: Font.FontMedium, paddingLeft: mobileW * 2 / 100, }}>Videographer */}
                {/* <View style={{ alignSelf: 'center', justifyContent: 'center', alignItems: 'center', padding: config.device_type == 'ios' ? mobileW * 0 / 100 : mobileH * 0.2 / 100,paddingHorizontal:config.device_type == 'ios' ? mobileW*0/100 : mobileW*1.5/100 }}>
                    <Image style={{ width: mobileW * 1.3 / 100, height: mobileW * 1.3 / 100, marginLeft: config.device_type == 'ios' ? mobileW * 3.5 / 100 : mobileW * 0 / 100 }} source={localimag.white}></Image>
                  </View>Decorators */}
                {/* </Text> */}
              </View>
            </View>
            <View style={styles.dotIcon}>
              <TouchableOpacity
                onPress={() => {
                  this.setState({ chat_popup: true });
                }}
              >
                <Image
                  style={{
                    width: (mobileW * 5.7) / 100,
                    height: (mobileW * 5.7) / 100,
                  }}
                  resizeMode="contain"
                  source={localimag.dots}
                ></Image>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
        {/* ===================header end=============== */}
        <View
          style={{
            alignItems: "center",
            borderTopRightRadius: (mobileW * 4) / 100,
            borderTopLeftRadius: (mobileW * 4) / 100,
            backgroundColor: Colors.whiteColor,
            height: mobileH,
            marginTop: (mobileH * -2) / 100,
          }}
        >
          <ScrollView
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              marginTop: (mobileH * 1.5) / 100,
              // paddingBottom: mobileH * 30 / 100
            }}
          >
            <TouchableOpacity
              style={{
                flex: 1,
                paddingBottom: (mobileW * 30) / 100,
                marginTop: (mobileW * 0.2) / 100,
                backgroundColor: Colors.whiteColor,
              }}
              activeOpacity={1}
            >
              <View
                style={{
                  paddingTop: (mobileW * 5) / 100,
                  paddingHorizontal: (mobileW * 2) / 100,
                }}
              >
                <FlatList
                  data={Comments_data}
                  keyExtractor={(item, index) => index.toString()}
                  contentContainerStyle={{ paddingBottom: (mobileW * 0) / 100 }}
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
                          item.status == 1 ? styles.rightcard : styles.leftcard,
                          { flexDirection: "row" },
                        ]}
                      >
                        <Text
                          style={{
                            width: "100%",
                            fontSize: (mobileW * 3.5) / 100,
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
                          fontSize: (mobileW * 2.9) / 100,
                          paddingTop: (mobileW * 1) / 100,
                          textAlign: "right",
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
              <View
                style={{
                  height: (mobileW * 15) / 100,

                  flexDirection: "row",
                  justifyContent: "space-around",
                  // bottom: 0,
                  marginTop: (mobileH * 30) / 100,

                  // position: 'absolute',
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
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  ViewText: {
    flexDirection: "row",
    width: "95%",
    borderBottomWidth: 1.5,
    alignSelf: "center",
    borderBottomColor: Colors.greyColor,
    marginTop: (mobileW * 5) / 100,
    paddingLeft: (mobileW * 4) / 100,
    alignItems: "center",

    padding: (mobileW * 0.2) / 100,
    backgroundColor: Colors.whiteColor,
  },
  linearGradient: {
    marginTop: (mobileH * 1) / 100,
    height: (mobileH * 7) / 100,
    width: (mobileW * 90) / 100,
    borderRadius: (mobileW * 1.5) / 100, // <-- Outer Border Radius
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
    paddingVertical: (mobileW * 0.5) / 100,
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
    //backgroundColor:'#63B9F',
    // backgroundColor:'#4E0FB4',
    // backgroundColor: '#F5ECFE',
    backgroundColor: "#E9E7E8",
    // backgroundColor:Colors.theamcolor,
    paddingHorizontal: (mobileW * 6) / 100,
    width: "100%",
    justifyContent: "flex-start",
    paddingVertical: (mobileW * 3) / 100,
    marginTop: (mobileH * 1) / 100,
    // borderRadius:mobileW*15/100,
    borderTopLeftRadius: (mobileW * 10) / 100,
    borderTopRightRadius: (mobileW * 10) / 100,
    borderBottomLeftRadius: (mobileW * 10) / 100,
  },
  leftcard: {
    backgroundColor: "#80B141",
    //  backgroundColor:'#8B64DB',
    // backgroundColor: '#EDEBFD',
    // backgroundColor:Colors.theamcolor,
    // backgroundColor:Colors.greyColor,
    paddingHorizontal: (mobileW * 6) / 100,
    width: "100%",
    justifyContent: "flex-start",
    paddingVertical: (mobileW * 3) / 100,
    marginTop: (mobileH * 1) / 100,
    // borderRadius:mobileW*15/100,
    borderTopLeftRadius: (mobileW * 10) / 100,
    borderTopRightRadius: (mobileW * 10) / 100,
    // borderBottomLeftRadius: mobileW * 3 / 100,
    borderBottomRightRadius: (mobileW * 10) / 100,
  },

  textInputView: {
    width: "70%",
    backgroundColor: Colors.greyColor,
    justifyContent: "center",
    paddingLeft: (mobileW * 2) / 100,
    alignSelf: "center",
    fontSize: (mobileW * 4.3) / 100,

    fontFamily: Font.FontMedium,
    color: Colors.border_color,
    paddingVertical: (mobileW * 2) / 100,
    //   backgroundColor:'red'
  },

  header_view: {
    width: (mobileW * 100) / 100,
    flexDirection: "row",
    // paddingHorizontal: 6,
    alignItems: "center",
    height: (mobileH * 12) / 100,
    //backgroundColor: Colors.greyColor,
    // elevation: 5,
    // shadowColor: '#000',
    // shadowOffset: {width: 0, height: 0},
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
    alignSelf: "center",
  },
  backIcon: {
    width: "10%",
    alignItems: "center",
  },
  dotIcon: {
    width: "13%",
    alignItems: "flex-end",
    marginRight: (mobileW * 5) / 100,
  },

  headerText: {
    width: "80%",

    //   alignItems:'center'
  },

  headerText2: {
    width: "15%",
    alignItems: "center",
  },

  logo: {
    width: (mobileW * 100) / 100,

    height: (mobileH * 100) / 100,
  },
  ImageView: {
    width: "8%",
  },
  buttonView1: {
    width: "65%",
    borderRadius: (mobileW * 6) / 100,
    paddingVertical: (mobileW * 3.5) / 100,
    padding: (mobileW * 0.5) / 100,
    backgroundColor: Colors.border_color,
    alignSelf: "center",
    justifyContent: "center",
    marginTop: (mobileW * 10) / 100,
    shadowColor: Colors.border_color,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 3,
  },

  lineview: {
    width: (mobileW * 88) / 100,
    marginTop: (mobileW * 0.5) / 100,
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.app_border_color,
    alignSelf: "center",
    justifyContent: "center",
    //marginLeft: config.device_type == 'android' ? mobileW * 2 / 100 : mobileW * 1 / 100
  },
  linearGradient1: {
    marginTop: (mobileH * 1) / 100,
    height: (mobileH * 9) / 100,
    width: (mobileW * 100) / 100,
    borderTopLeftRadius: (mobileW * 4.5) / 100, // <-- Outer Border Radius
    borderTopRightRadius: (mobileW * 4.5) / 100, // <-- Outer Border Radius
  },
  linearGradient: {
    // marginTop:mobileH*1/100,
    height: (mobileH * 23) / 100,
    width: (mobileW * 100) / 100,
    //borderRadius: mobileW*1.5/100, // <-- Outer Border Radius
  },
});
