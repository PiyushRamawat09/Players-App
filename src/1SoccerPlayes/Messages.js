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

export default class extends Component {
  constructor(props) {
    super(props);
    this.state = {
      notification_arr: [
        {
          index: 1,
          name: "Atlético  Madrid",
          date: "10:00 AM",
          chech: localimag.check_icon_c2,
          details: "Hello",
          // del: 'Decorators',
          message: "Club/Team",
          img: localimag.Boy2,
          pagename: "Chat1",
          status: true,
        },
        {
          index: 2,
          name: "Akshay Jain",
          date: "08:00 AM",
          details: "Ok so i will tell the dateb for work",
          // del: 'Caterers',
          message: "Recruiter",
          img: localimag.Girl1,
          pagename: "ChatDemo",
          status: true,
        },
        {
          index: 3,
          name: "Atlético  Madrid",
          date: "07:00 AM",
          chech: localimag.check_icon_c2,
          details: "Hello sir i am interested in your..",
          // del: 'Dj & Sound',
          message: "Club/Team",
          img: localimag.Girl4,
          pagename: "ChatDemo",
        },
        {
          index: 4,
          name: "Akansha Sharma",
          date: "06:00 AM",
          details: "Ok so i will tell the date for work",
          // del: 'Dj & Sound',
          message: "Recruiter",
          img: localimag.Girl10,
          pagename: "ChatDemo",
        },
      ],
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
              onPress={() => this.props.navigation.goBack()}
              activeOpacity={0.7}
            >
              <Image
                source={localimag.back}
                resizeMode="cover"
                style={{
                  width: (mobileW * 4.5) / 100,
                  height: (mobileW * 4.5) / 100,
                  marginLeft: (mobileW * 3) / 100,
                  // alignSelf: 'center',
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
              {Lang_chg.Messages[config.language]}
            </Text>
          </View>
          {/* =====================for icon */}
          <View
            style={{
              width: (mobileW * 15) / 100,
            }}
          >
            {/* <TouchableOpacity
                            onPress={() => this.props.navigation.navigate('')}
                            activeOpacity={0.7}
                        >
                            <Image source={localimag.Group2755}
                                resizeMode='cover'
                                style={{
                                    width: mobileW * 6 / 100,
                                    height: mobileW * 6 / 100,
                                    alignSelf: 'center',
                                }}>
                            </Image>
                        </TouchableOpacity> */}
          </View>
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
            <FlatList
              style={{ marginTop: (mobileH * 1) / 100 }}
              data={this.state.notification_arr}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  onPress={() => this.props.navigation.navigate(item.pagename)}
                  style={{
                    borderBottomWidth: (mobileW * 0.2) / 100,
                    borderColor: Colors.black_color,
                    width: mobileW,
                    paddingHorizontal: (mobileW * 2) / 100,
                    backgroundColor: Colors.whiteColor,
                    paddingVertical: (mobileH * 1.5) / 100,
                    marginTop: (mobileH * 0.5) / 100,
                    justifyContent: "center",
                    alignItems: "center",
                    alignSelf: "center",
                  }}
                >
                  <View
                    style={{
                      alignItems: "flex-start",
                      flexDirection: "row",
                      alignSelf: "center",
                      justifyContent: "center",
                    }}
                  >
                    <View
                      style={{
                        paddingRight: (mobileW * 3) / 100,
                        alignItems: "center",
                        alignSelf: "center",
                        marginTop: (mobileH * 0.5) / 100,
                      }}
                    >
                      <Image
                        style={{
                          width: (mobileW * 10.5) / 100,
                          height: (mobileW * 10.5) / 100,
                          borderRadius: (mobileW * 15) / 100,
                        }}
                        source={item.img}
                      ></Image>
                    </View>
                    <View>
                      <View
                        style={{
                          flexDirection: "row",
                          width: (mobileW * 79) / 100,
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <View
                          style={{
                            alignItems: "flex-start",
                            flexDirection: "row",
                          }}
                        >
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              color: Colors.black_color,
                              fontSize: (mobileW * 3.7) / 100,
                            }}
                          >
                            {item.name}
                          </Text>
                          {/* <Image style={{width:mobileW*4/100, height:mobileW*4/100,  }} resizeMode='cover' source={item.chech}></Image> */}
                        </View>
                        <View style={{ alignItems: "flex-end" }}>
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              color: Colors.black_color,
                              fontSize: (mobileW * 2.7) / 100,
                            }}
                          >
                            {item.date}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          alignItems: "flex-start",
                          flexDirection: "row",
                        }}
                      >
                        <View
                          style={{
                            flexDirection: "row",
                            width: (mobileW * 79) / 100,
                            justifyContent: "space-between",
                          }}
                        >
                          <View style={{ alignItems: "flex-start" }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                color: Colors.black_color,
                                fontSize: (mobileW * 3) / 100,
                              }}
                            >
                              {item.details}
                            </Text>
                            <Text
                              style={{
                                fontFamily: Font.FontMedium,
                                color: Colors.ButtonYellow,
                                fontSize: (mobileW * 2.8) / 100,
                              }}
                            >
                              {item.message}
                            </Text>
                          </View>
                          <View
                            style={{
                              alignItems: "center",
                              marginTop: (mobileH * 0) / 100,
                              marginRight: (mobileW * 0.3) / 100,
                            }}
                          >
                            {item.status == true && (
                              <View
                                style={{
                                  backgroundColor: Colors.ButtonYellow,
                                  borderRadius: (mobileW * 15) / 100,
                                  paddingHorizontal: (mobileW * 1.5) / 100,
                                  paddingVertical: (mobileW * 0.3) / 100,
                                  alignItems: "center",
                                  alignSelf: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <Text
                                  style={{
                                    color: Colors.whiteColor,
                                    fontFamily: Font.FontBold,
                                    fontSize: (mobileW * 2.5) / 100,
                                    textAlign: "center",
                                  }}
                                >
                                  1
                                </Text>
                              </View>
                            )}
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* <View style={{ width: mobileW, borderBottomWidth: 0.5, borderBottomColor: Colors.border_color,backgroundColor:Colors.border_color, alignSelf: 'center', }} /> */}
                </TouchableOpacity>
              )}
            />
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
});
