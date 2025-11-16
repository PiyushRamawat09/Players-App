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
import FooterRrcruiter from "../Provider/FooterRrcruiter";
import LinearGradient from "react-native-linear-gradient";
import { firebaseprovider } from "../Provider/utilslib/Utils";
class R_MyProject extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 0,
      headerList: [
        { id: 0, name: Lang_chg.projects_txt[config.language], status: true },
        { id: 1, name: Lang_chg.players[config.language], status: false },
        { id: 2, name: Lang_chg.Clubs[config.language], status: false },
      ],
      imageArr: [
        { id: 0, img: localimag.boy4 },
        { id: 1, img: localimag.boy4 },
        { id: 2, img: localimag.boy4 },
      ],
      club_arr: [],
      player_arr: [],
      project_arr: [],
      show_arr: "",
      subscription_status: 0,
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  componentDidMount() {
    firebaseprovider.firebaseUserGetInboxCount();
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
    this.getAllProjects(0);

    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        consolepro.consolelog("I am in focus");
        this.getAllProjects(1);
      }
    );
  }

  getAllProjects = async (page) => {
    let result = await localStorage.getItemObject("user_arr");
    let user_id_get = "";
    if (result != null) {
      user_id_get = result.user_id;
      this.setState({
        user_id: user_id_get,
        subscription_status: result.subscription_status,
      });

      let { who_you_are, nationality_id, position_id } = this.state;
      consolepro.consolelog({ who_you_are, nationality_id, position_id });

      let url =
        config.baseURL +
        "recruiter_get_all_projects.php?user_id=" +
        result.user_id;

      consolepro.consolelog("url", url);
      apifuntion
        .getApi(url, page)
        .then((obj) => {
          consolepro.consolelog(obj);
          if (obj.success == "true") {
            consolepro.consolelog("obj", obj);
            let data = obj.project_arr;
            if (data != "NA") {
              this.setState({ project_arr: data });
            } else {
              this.setState({ project_arr: [] });
            }
            let data1 = obj.player_arr;
            if (data1 != "NA") {
              this.setState({ player_arr: data1 });
            } else {
              this.setState({ player_arr: [] });
            }
            let data2 = obj.club_arr;
            if (data2 != "NA") {
              this.setState({ club_arr: data2 });
            } else {
              this.setState({ club_arr: [] });
            }
            if (this.state.tabId == 0) {
              this.setState({ show_arr: data });
            }
          } else {
            if (
              obj.active_status == 0 ||
              obj.account_active_status == 0 ||
              obj.active_status == "0"
            ) {
              config.checkUserDeactivate(this.props.navigation);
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
          msgProvider.alert(
            msgTitle.internet[config.language],
            msgText.networkconnection[config.language],
            false
          );
        });
    }
  };
  handleBackPress = () => {
    return true;
  };

  getView = (item, index) => {
    let category_arr = this.state.headerList;
    for (let i = 0; i < category_arr.length; i++) {
      category_arr[i].status = false;
    }
    category_arr[index].status = !category_arr[index].status;
    let id = category_arr[index].id;
    consolepro.consolelog("category_arr", category_arr);
    consolepro.consolelog("id", id);
    this.setState({
      headerList: category_arr,
      tabId: id,
    });
  };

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
          <View style={{ width: mobileW, marginTop: (mobileW * 2) / 100 }}>
            <Text
              style={{
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontBold,
                color: Colors.black_color,
                alignSelf: "center",
              }}
            >
              {Lang_chg.Myproject[config.language]}
            </Text>
          </View>
          {/* ----------button---------- */}
          <TouchableOpacity
            onPress={() => {
              this.state.subscription_status == 0
                ? config.subscription_alert(this.props.navigation)
                : this.props.navigation.navigate("R_Create_New_Project");
            }}
            style={{
              alignItems: "center",
              alignSelf: "center",
              marginTop: (mobileH * 4) / 100,
              width: (mobileW * 86) / 100,
              paddingVertical: (mobileW * 3) / 100,
              justifyContent: "center",
              borderRadius: (mobileW * 8) / 100,
              backgroundColor: "#519E2F",
              flexDirection: "row",
            }}
          >
            <View style={{ width: (mobileW * 5) / 100 }}>
              <Image
                source={localimag.addCircleWhite}
                style={{
                  height: (mobileW * 3.5) / 100,
                  width: (mobileW * 3.5) / 100,
                }}
              />
            </View>
            <Text
              style={{
                fontSize: (mobileW * 3.5) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.whiteColor,
              }}
            >
              {Lang_chg.create_new_project[config.language]}
            </Text>
          </TouchableOpacity>
          {/* tab view start */}
          <View>
            <FlatList
              data={this.state.headerList}
              contentContainerStyle={
                {
                  //borderBottomColor:Colors.lightGray,
                  //borderBottomWidth:4
                }
              }
              //   numColumns={2}
              horizontal={true}
              scrollEnabled={false}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => {
                    this.getView(item, index);
                  }}
                  style={[
                    {
                      paddingVertical: (mobileW * 7) / 100,
                      width: (mobileW * 33.3) / 100,
                    },
                    item.status == true
                      ? {
                          borderBottomColor: Colors.greentabbottom,
                          borderBottomWidth: (mobileW * 1) / 100,
                        }
                      : {
                          borderBottomColor: Colors.lightGray,
                          borderBottomWidth: 1,
                        },
                  ]}
                >
                  <Text
                    style={{
                      textAlign: "center",
                      fontFamily: Font.FontSemiBold,
                      color:
                        item.status == true ? Colors.black_color : Colors.Grey2,
                      fontSize: (mobileW * 3.7) / 100,
                    }}
                    numberOfLines={1}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
            ></FlatList>
          </View>
          {/* tab view end */}
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: (mobileH * 40) / 100,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
              {/* -----------------Playerslist--------------------- */}
              {this.state.tabId == 0 && (
                <>
                  {this.state.project_arr.length > 0 ? (
                    <View>
                      <>
                        {this.state.project_arr.map((data) => {
                          return (
                            <View
                              style={{
                                width: (mobileW * 90) / 100,
                                alignSelf: "center",
                              }}
                            >
                              <TouchableOpacity
                                activeOpacity={0.9}
                                //onPress={()=>this.props.navigation.navigate('T_ProposalDetailPlayer')}
                                onPress={() =>
                                  this.props.navigation.navigate(
                                    "SelectedCandiddate",
                                    {
                                      project_id: data.project_id,
                                      who_you_are: data.who_you_are,
                                    }
                                  )
                                }
                              >
                                <LinearGradient
                                  colors={["#E2EDD3", Colors.whiteColor]}
                                  start={{ x: 0, y: 0 }}
                                  end={{ x: 0, y: 1 }}
                                  style={{
                                    backgroundColor: Colors.whiteColor,
                                    elevation: Font.elevation,
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 0 },
                                    shadowOpacity: 0.1,
                                    shadowRadius: 5,
                                    paddingVertical: (mobileH * 2) / 100,
                                    width: (mobileW * 90) / 100,
                                    alignSelf: "center",
                                    //paddingBottom: mobileH * 2.5 / 100,
                                    marginTop: (mobileW * 5) / 100,
                                    borderWidth: 1,
                                    borderColor: Colors.lightGreen1,
                                    borderRadius: (mobileW * 1.5) / 100,
                                  }}
                                >
                                  {/*  */}
                                  <View
                                    style={{
                                      width: (mobileW * 50) / 100,
                                      marginLeft: (mobileW * 5) / 100,
                                    }}
                                  >
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.black_color,
                                        //marginTop: mobileH * 0.5 / 100
                                      }}
                                    >
                                      {data.project_name}
                                    </Text>
                                  </View>
                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      flexDirection: "row",
                                      marginBottom: (mobileW * 1) / 100,
                                      alignSelf: "center",
                                    }}
                                  >
                                    <View
                                      style={{
                                        width: (mobileW * 62) / 100,
                                        alignSelf: "center",
                                      }}
                                    >
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 3.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.Greentxt,
                                          marginTop: (mobileH * 1) / 100,
                                        }}
                                      >
                                        {data.position_name}
                                      </Text>
                                    </View>
                                    {data.nationality_image != "NA" && (
                                      <View
                                        style={{
                                          width: (mobileW * 20) / 100,
                                          flexDirection: "row",
                                          marginTop: (mobileW * 2) / 100,
                                        }}
                                      >
                                        <View
                                          style={{
                                            width: (mobileW * 5) / 100,
                                            marginLeft: (mobileW * 5) / 100,
                                          }}
                                        >
                                          <Image
                                            source={{
                                              uri:
                                                config.img_url +
                                                data.nationality_image,
                                            }}
                                            style={{
                                              height: (mobileW * 4) / 100,
                                              width: (mobileW * 4) / 100,
                                              marginTop: (mobileW * 1) / 100,
                                            }}
                                          ></Image>
                                        </View>
                                        <View
                                          style={{
                                            width: (mobileW * 15) / 100,
                                          }}
                                        >
                                          <Text
                                            style={{
                                              fontSize: (mobileW * 3) / 100,
                                              fontFamily: Font.FontSemiBold,
                                              color: Colors.black_color,
                                              marginTop: (mobileH * 0.5) / 100,
                                            }}
                                          >
                                            {data.nationality_name}
                                          </Text>
                                        </View>
                                      </View>
                                    )}
                                  </View>

                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: "center",
                                      marginTop: (mobileW * 1) / 100,
                                    }}
                                  >
                                    <Text
                                      numberOfLines={2}
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontMedium,
                                        color: Colors.Grey1,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}
                                    >
                                      {data.project_description}
                                    </Text>
                                    {data.who_you_are == 1 ? (
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 3.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                          marginTop: (mobileW * 5) / 100,
                                        }}
                                      >
                                        Player
                                      </Text>
                                    ) : (
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 3.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                          marginTop: (mobileW * 5) / 100,
                                        }}
                                      >
                                        Club
                                      </Text>
                                    )}
                                  </View>

                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: "center",
                                      flexDirection: "row",
                                      marginTop: (mobileW * 3) / 100,
                                    }}
                                  >
                                    <View
                                      style={{
                                        width: (mobileW * 50) / 100,
                                        alignSelf: "center",
                                      }}
                                    >
                                      <FlatList
                                        data={data.pipeline_player}
                                        horizontal={true}
                                        showsHorizontalScrollIndicator={false}
                                        contentContainerStyle={{
                                          paddingRight: (mobileW * 4) / 100,
                                        }}
                                        renderItem={({ item, index }) => {
                                          return (
                                            <View style={{}}>
                                              <View
                                                style={{
                                                  flexDirection: "row",
                                                  alignSelf: "center",
                                                  alignItems: "center",
                                                  width: (mobileW * 5) / 100,
                                                }}
                                              >
                                                {index > 3 ? (
                                                  <ImageBackground
                                                    imageStyle={{
                                                      borderRadius:
                                                        (mobileW * 4) / 100,
                                                      backgroundColor:
                                                        Colors.black_color,
                                                      opacity: 0.5,
                                                    }}
                                                    style={{
                                                      width:
                                                        (mobileW * 8) / 100,
                                                      height:
                                                        (mobileW * 8) / 100,
                                                    }}
                                                    source={{
                                                      uri:
                                                        config.img_url +
                                                        item.player_image,
                                                    }}
                                                  >
                                                    <Text
                                                      style={{
                                                        fontFamily:
                                                          Font.FontMedium,
                                                        fontSize:
                                                          (mobileW * 3) / 100,
                                                        color:
                                                          Colors.whiteColor,
                                                        textAlign: "center",
                                                        marginTop:
                                                          (mobileW * 1.2) / 100,
                                                      }}
                                                    >
                                                      +{data.count}
                                                    </Text>
                                                  </ImageBackground>
                                                ) : (
                                                  <Image
                                                    style={{
                                                      width:
                                                        (mobileW * 8) / 100,
                                                      height:
                                                        (mobileW * 8) / 100,
                                                      borderRadius:
                                                        (mobileW * 4) / 100,
                                                    }}
                                                    source={{
                                                      uri:
                                                        config.img_url +
                                                        item.player_image,
                                                    }}
                                                  ></Image>
                                                )}
                                              </View>
                                            </View>
                                          );
                                        }}
                                      />
                                    </View>
                                  </View>
                                </LinearGradient>
                              </TouchableOpacity>
                            </View>
                          );
                        })}
                      </>
                    </View>
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        alignItems: "center",
                        marginTop: (mobileH * 15) / 100,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          color: Colors.black_color,
                          fontFamily: Font.FontMedium,
                        }}
                      >
                        {Lang_chg.no_projects_txt[config.language]}
                      </Text>
                    </View>
                  )}
                </>
              )}
              {this.state.tabId == 1 && (
                <>
                  {this.state.player_arr.length > 0 ? (
                    <View>
                      <>
                        {this.state.player_arr.map((data1) => {
                          return (
                            <View
                              style={{
                                width: (mobileW * 90) / 100,
                                alignSelf: "center",
                              }}
                            >
                              <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() =>
                                  this.props.navigation.navigate(
                                    "SelectedCandiddate",
                                    {
                                      project_id: data1.project_id,
                                      who_you_are: data1.who_you_are,
                                    }
                                  )
                                }
                                //onPress={()=>this.props.navigation.navigate('R_ProjectDetails',{'project_id':data1.project_id,'other_user_id':data1.player_id})}
                              >
                                <LinearGradient
                                  colors={["#E2EDD3", Colors.whiteColor]}
                                  start={{ x: 0, y: 0 }}
                                  end={{ x: 0, y: 1 }}
                                  style={{
                                    backgroundColor: Colors.whiteColor,
                                    elevation: Font.elevation,
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 0 },
                                    shadowOpacity: 0.1,
                                    shadowRadius: 5,
                                    paddingVertical: (mobileH * 2) / 100,
                                    width: (mobileW * 90) / 100,
                                    alignSelf: "center",
                                    //paddingBottom: mobileH * 2.5 / 100,
                                    marginTop: (mobileW * 5) / 100,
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
                                      style={{
                                        width: (mobileW * 12) / 100,
                                        alignSelf: "center",
                                      }}
                                    >
                                      <Image
                                        source={{
                                          uri:
                                            config.img_url + data1.player_image,
                                        }}
                                        style={{
                                          height: (mobileW * 8.5) / 100,
                                          width: (mobileW * 8.5) / 100,
                                          borderRadius: (mobileW * 4.3) / 100,
                                        }}
                                      />
                                    </View>
                                    <View
                                      style={{
                                        width: (mobileW * 50) / 100,
                                        alignSelf: "center",
                                      }}
                                    >
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 3.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                          //marginTop: mobileH * 0.5 / 100
                                        }}
                                      >
                                        {data1.player_name}, {data1.player_age}
                                      </Text>

                                      <Text
                                        style={{
                                          fontSize: (mobileW * 3) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                          //marginTop: mobileH * 0.5 / 100
                                        }}
                                      >
                                        Player
                                      </Text>
                                    </View>
                                    {data1.nationality_image != "NA" && (
                                      <View
                                        style={{
                                          width: (mobileW * 20) / 100,
                                          flexDirection: "row",
                                          marginTop: (mobileW * 2) / 100,
                                        }}
                                      >
                                        <View
                                          style={{
                                            width: (mobileW * 5) / 100,
                                            marginLeft: (mobileW * 5) / 100,
                                          }}
                                        >
                                          <Image
                                            source={{
                                              uri:
                                                config.img_url +
                                                data1.nationality_image,
                                            }}
                                            style={{
                                              height: (mobileW * 4) / 100,
                                              width: (mobileW * 4) / 100,
                                              marginTop: (mobileW * 1) / 100,
                                            }}
                                          ></Image>
                                        </View>
                                        <View
                                          style={{
                                            width: (mobileW * 15) / 100,
                                          }}
                                        >
                                          <Text
                                            style={{
                                              fontSize: (mobileW * 3) / 100,
                                              fontFamily: Font.FontSemiBold,
                                              color: Colors.black_color,
                                              marginTop: (mobileH * 0.5) / 100,
                                            }}
                                          >
                                            {data1.nationality_name}
                                          </Text>
                                        </View>
                                      </View>
                                    )}
                                  </View>
                                  {/*  */}
                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: "center",
                                    }}
                                  >
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Greentxt,
                                        marginTop: (mobileH * 1) / 100,
                                      }}
                                    >
                                      {data1.position_name}
                                    </Text>
                                  </View>
                                  {/*  */}
                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: "center",
                                      marginTop: (mobileW * 1) / 100,
                                    }}
                                  >
                                    <Text
                                      numberOfLines={2}
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontMedium,
                                        color: Colors.Grey1,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}
                                    >
                                      {data1.project_description}
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.black_color,
                                        marginTop: (mobileW * 5) / 100,
                                      }}
                                    >
                                      club
                                    </Text>
                                  </View>

                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: "center",
                                      flexDirection: "row",
                                      marginTop: (mobileW * 3) / 100,
                                    }}
                                  >
                                    <View
                                      style={{
                                        width: (mobileW * 50) / 100,
                                        alignSelf: "center",
                                      }}
                                    >
                                      <FlatList
                                        data={data1.get_club}
                                        horizontal={true}
                                        showsHorizontalScrollIndicator={false}
                                        contentContainerStyle={{
                                          paddingRight: (mobileW * 4) / 100,
                                        }}
                                        renderItem={({ item, index }) => (
                                          <View style={{}}>
                                            {/* -----------Images---------- */}
                                            <View
                                              style={{
                                                flexDirection: "row",
                                                alignSelf: "center",
                                                alignItems: "center",
                                                width: (mobileW * 5) / 100,
                                              }}
                                            >
                                              {index > 3 ? (
                                                <ImageBackground
                                                  imageStyle={{
                                                    borderRadius:
                                                      (mobileW * 4) / 100,
                                                    backgroundColor:
                                                      Colors.black_color,
                                                    opacity: 0.5,
                                                  }}
                                                  style={{
                                                    width: (mobileW * 8) / 100,
                                                    height: (mobileW * 8) / 100,
                                                  }}
                                                  source={{
                                                    uri:
                                                      config.img_url +
                                                      item.club_image,
                                                  }}
                                                >
                                                  <Text
                                                    style={{
                                                      fontFamily:
                                                        Font.FontMedium,
                                                      fontSize:
                                                        (mobileW * 4.5) / 100,
                                                      color: Colors.whiteColor,
                                                      textAlign: "center",
                                                      marginTop:
                                                        (mobileW * 1) / 100,
                                                    }}
                                                  >
                                                    +
                                                    {data.get_club.length -
                                                      index}
                                                  </Text>
                                                </ImageBackground>
                                              ) : (
                                                <Image
                                                  style={{
                                                    width: (mobileW * 8) / 100,
                                                    height: (mobileW * 8) / 100,
                                                    borderRadius:
                                                      (mobileW * 4) / 100,
                                                  }}
                                                  source={{
                                                    uri:
                                                      config.img_url +
                                                      item.club_image,
                                                  }}
                                                ></Image>
                                              )}
                                              {/* ----------------- */}
                                            </View>
                                          </View>
                                        )}
                                      />
                                    </View>
                                  </View>
                                </LinearGradient>
                              </TouchableOpacity>
                            </View>
                          );
                        })}
                      </>
                    </View>
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        alignItems: "center",
                        marginTop: (mobileH * 15) / 100,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          color: Colors.black_color,
                          fontFamily: Font.FontMedium,
                        }}
                      >
                        {Lang_chg.no_projects_txt[config.language]}
                      </Text>
                    </View>
                  )}
                </>
              )}
              {this.state.tabId == 2 && (
                <>
                  {this.state.club_arr.length > 0 ? (
                    <View>
                      <>
                        {this.state.club_arr.map((data2) => {
                          return (
                            <View
                              style={{
                                width: (mobileW * 90) / 100,
                                alignSelf: "center",
                              }}
                            >
                              <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() =>
                                  this.props.navigation.navigate(
                                    "R_ProjectDetails",
                                    {
                                      project_id: data2.project_id,
                                      other_user_id: data2.club_id,
                                    }
                                  )
                                }
                              >
                                <LinearGradient
                                  colors={["#E2EDD3", Colors.whiteColor]}
                                  start={{ x: 0, y: 0 }}
                                  end={{ x: 0, y: 1 }}
                                  style={{
                                    backgroundColor: Colors.whiteColor,
                                    elevation: Font.elevation,
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 0 },
                                    shadowOpacity: 0.1,
                                    shadowRadius: 5,
                                    paddingVertical: (mobileH * 2) / 100,
                                    width: (mobileW * 90) / 100,
                                    alignSelf: "center",
                                    //paddingBottom: mobileH * 2.5 / 100,
                                    marginTop: (mobileW * 5) / 100,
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
                                      style={{
                                        width: (mobileW * 12) / 100,
                                        alignSelf: "center",
                                      }}
                                    >
                                      <Image
                                        source={{
                                          uri:
                                            config.img_url + data2.club_image,
                                        }}
                                        style={{
                                          height: (mobileW * 8.5) / 100,
                                          width: (mobileW * 8.5) / 100,
                                        }}
                                      />
                                    </View>
                                    <View
                                      style={{
                                        width: (mobileW * 50) / 100,
                                        alignSelf: "center",
                                      }}
                                    >
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 3.3) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                          //marginTop: mobileH * 0.5 / 100
                                        }}
                                      >
                                        {data2.club_name}
                                      </Text>
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.5) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.black_color,
                                          //marginTop: mobileH * 0.5 / 100
                                        }}
                                      >
                                        Club
                                      </Text>
                                    </View>
                                    {data2.nationality_image != "NA" && (
                                      <View
                                        style={{
                                          width: (mobileW * 20) / 100,
                                          flexDirection: "row",
                                          marginTop: (mobileW * 2) / 100,
                                        }}
                                      >
                                        <View
                                          style={{
                                            width: (mobileW * 5) / 100,
                                            marginLeft: (mobileW * 5) / 100,
                                          }}
                                        >
                                          <Image
                                            source={{
                                              uri:
                                                config.img_url +
                                                data2.nationality_image,
                                            }}
                                            style={{
                                              height: (mobileW * 4) / 100,
                                              width: (mobileW * 4) / 100,
                                              marginTop: (mobileW * 1) / 100,
                                            }}
                                          ></Image>
                                        </View>
                                        <View
                                          style={{
                                            width: (mobileW * 15) / 100,
                                          }}
                                        >
                                          <Text
                                            style={{
                                              fontSize: (mobileW * 3) / 100,
                                              fontFamily: Font.FontMedium,
                                              color: Colors.lightBlck,
                                              marginTop: (mobileH * 0.5) / 100,
                                            }}
                                          >
                                            {data2.nationality_name}
                                          </Text>
                                        </View>
                                      </View>
                                    )}
                                  </View>
                                  {/*  */}
                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: "center",
                                    }}
                                  >
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Greentxt,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}
                                    >
                                      {data2.position_names_get}
                                    </Text>
                                  </View>
                                  {/*  */}
                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: "center",
                                      marginTop: (mobileW * 1) / 100,
                                    }}
                                  >
                                    <Text
                                      numberOfLines={2}
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontMedium,
                                        color: Colors.greyColor,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}
                                    >
                                      {data2.project_description}
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.black_color,
                                        marginTop: (mobileW * 5) / 100,
                                      }}
                                    >
                                      {Lang_chg.player[config.language]}
                                    </Text>
                                  </View>

                                  <View
                                    style={{
                                      width: (mobileW * 80) / 100,
                                      alignSelf: "center",
                                      flexDirection: "row",
                                      marginTop: (mobileW * 3) / 100,
                                    }}
                                  >
                                    <View
                                      style={{
                                        width: (mobileW * 50) / 100,
                                        alignSelf: "center",
                                      }}
                                    >
                                      <FlatList
                                        data={data2.get_player}
                                        horizontal={true}
                                        showsHorizontalScrollIndicator={false}
                                        contentContainerStyle={{
                                          paddingRight: (mobileW * 4) / 100,
                                        }}
                                        renderItem={({ item, index }) => (
                                          <View style={{}}>
                                            {/* -----------Images---------- */}
                                            <View
                                              style={{
                                                flexDirection: "row",
                                                alignSelf: "center",
                                                alignItems: "center",
                                                width: (mobileW * 5) / 100,
                                              }}
                                            >
                                              {index > 3 ? (
                                                <ImageBackground
                                                  imageStyle={{
                                                    borderRadius:
                                                      (mobileW * 4) / 100,
                                                    backgroundColor:
                                                      Colors.black_color,
                                                    opacity: 0.5,
                                                  }}
                                                  style={{
                                                    width: (mobileW * 8) / 100,
                                                    height: (mobileW * 8) / 100,
                                                  }}
                                                  source={{
                                                    uri:
                                                      config.img_url +
                                                      item.player_image,
                                                  }}
                                                >
                                                  <Text
                                                    style={{
                                                      fontFamily:
                                                        Font.FontMedium,
                                                      fontSize:
                                                        (mobileW * 3) / 100,
                                                      color: Colors.whiteColor,
                                                      textAlign: "center",
                                                      marginTop:
                                                        (mobileW * 1.7) / 100,
                                                    }}
                                                  >
                                                    +{data2.count}
                                                  </Text>
                                                </ImageBackground>
                                              ) : (
                                                <Image
                                                  style={{
                                                    width: (mobileW * 8) / 100,
                                                    height: (mobileW * 8) / 100,
                                                    borderRadius:
                                                      (mobileW * 4) / 100,
                                                  }}
                                                  source={{
                                                    uri:
                                                      config.img_url +
                                                      item.player_image,
                                                  }}
                                                ></Image>
                                              )}
                                              {/* ----------------- */}
                                            </View>
                                          </View>
                                        )}
                                      />
                                    </View>
                                  </View>
                                </LinearGradient>
                              </TouchableOpacity>
                            </View>
                          );
                        })}
                      </>
                    </View>
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        alignItems: "center",
                        marginTop: (mobileH * 15) / 100,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          color: Colors.black_color,
                          fontFamily: Font.FontMedium,
                        }}
                      >
                        {Lang_chg.no_projects_txt[config.language]}
                      </Text>
                    </View>
                  )}
                </>
              )}
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
        {/* ============================Footer ====================== */}
        <FooterRrcruiter
          activepage="R_MyProject"
          usertype={1}
          footerpage={[
            {
              fname: "Home",
              name: "R_Home",
              image: localimag.homeinactive_icon,
              activeimage: localimag.homeactive_icon,
              countshow: false,
            },
            {
              fname: "My Projects",
              name: "R_MyProject",
              image: localimag.myproject,
              activeimage: localimag.project_active,
              countshow: false,
            },
            {
              fname: "Messages",
              name: "R_Messages",
              image: localimag.message,
              activeimage: localimag.mesage_active,
              countshow: count_inbox,
            },
            {
              fname: "My Earnings",
              name: "R_MyEarnings",
              image: localimag.coin,
              activeimage: localimag.earningactive,
              countshow: false,
            },
            {
              fname: "Profile",
              name: "R_Profile",
              image: localimag.profileinactive_icon,
              activeimage: localimag.profileactive_icon,
              countshow: false,
            },
          ]}
          navigation={this.props.navigation}
          imagestyle1={{
            width: (mobileW * 5) / 100,
            height: (mobileW * 5) / 100,
            backgroundColor: Colors.whiteColor,
            countcolor: "red",
            countbackground: "red",
          }}
          count_inbox={true}
        />
      </View>
    );
  }
}
export default R_MyProject;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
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
    borderWidth: (mobileW * 0.4) / 100,
    borderColor: Colors.whiteColor,
  },
  HeaderText: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3.1) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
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
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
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
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 2.8) / 100,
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
  ProposalView: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileH * 3) / 100,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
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
    color: Colors.grey,
    fontFamily: Font.Fontregular,
    marginLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallView: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: (mobileW * 3) / 100,
  },
});
