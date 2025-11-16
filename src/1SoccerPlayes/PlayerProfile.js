import React, { Component } from 'react';
import {
  Text,
  Linking,
  BackHandler,
  SafeAreaView,
  StatusBar,
  Platform,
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
} from 'react-native';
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
} from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Footer from '../Provider/Footer';
import LinearGradient from 'react-native-linear-gradient';
import ProgressCircle from 'react-native-progress-circle';
import ProgressBar from 'react-native-animated-progress';
import Share from 'react-native-share';

class PlayerProfile extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 0,
      generalTab: false,
      careerTab: false,
      mediHistory: false,
      skillTab: false,
      settingsTab: false,
      headerList: [
        { id: 0, name: Lang_chg.Profile[config.language], status: true },
        { id: 1, name: Lang_chg.newsvideo[config.language], status: false },
        { id: 2, name: Lang_chg.statistics[config.language], status: false },
      ],

      user_image: 'NA',
      email: '',
      mobile: '',
      experience: '',
      about: '',
      nationality_name: '',
      nationality_flag: '',
      type: '',
      rateappurl: '',
      sharemsg: '',
      userData: '',
      user_type: '',
      password_hide: false,
      user_img: '',
      subscription_status: 0,
      open_to_status: '',
      show_status: false,
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  componentDidMount() {
    consolepro.consolelog('iam create password');
    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );
    // this.getProfileDetails()
    this.getContent();
    this.getplayerdetails(0);
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        consolepro.consolelog('I am in focus');
        this.getplayerdetails(1);
      },
    );
  }

  getplayerdetails = async page => {
    let result = await localStorage.getItemObject('user_arr');
    if (result != null) {
      this.setState({
        user_id: result.user_id,
        user_type: result.user_type,
        type: result.user_type,
      });

      let url = config.baseURL + 'get_profile.php?user_id=' + result.user_id;

      consolepro.consolelog('url', url);
      apifuntion
        .getApi(url, page)
        .then(obj => {
          consolepro.consolelog(obj);
          if (obj.success == 'true') {
            consolepro.consolelog('obj', obj);
            this.setState({ refresh: false });
            var user_details = obj.user_details;
            if (obj.user_details != 'NA') {
              this.setState({ subscription_status: obj.subscription_status });
              this.setState({
                open_to_status: obj.open_status,
                show_status: true,
              });

              consolepro.consolelog('login_type', obj.user_details.login_type);
              if (obj.user_details.login_type == 'app') {
                this.setState({ password_hide: false });
              } else {
                this.setState({ password_hide: true });
              }

              this.setState({
                userData: user_details,
                nationality_name: user_details.nationality_name,
                nationality_flag: user_details.nationality_image,
                user_img: config.img_url + user_details.image,
                club_img: user_details.actual_team_name.image,
              });
            }
            if (obj.statics_arr != 'NA') {
              this.setState({ statics_arr: obj.statics_arr });
            } else {
              this.setState({ statics_arr: 'NA' });
            }
            if (obj.news_arr != 'NA') {
              this.setState({ news_arr: obj.news_arr });
            } else {
              this.setState({ news_arr: 'NA' });
            }
          } else {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }
        })
        .catch(error => {
          consolepro.consolelog('-------- error ------- ' + error);
          msgProvider.alert(
            msgTitle.internet[config.language],
            msgText.networkconnection[config.language],
            false,
          );
        });
    }
  };

  getContent = async () => {
    let url =
      config.baseURL + 'get_all_content.php?user_id=0' + '&user_type=' + 1;
    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('content_obj', obj);
          var data = obj.content_arr;
          if (data != 'NA') {
            content_arr = obj.content_arr;
            consolepro.consolelog('global content arr', content_arr);

            var rateappurl = '';

            if (config.device_type == 'ios') {
              rateappurl = obj.content_arr[5].content[0];
            }
            if (config.device_type == 'android') {
              rateappurl = obj.content_arr[4].content[0];
            }
            consolepro.consolelog('sharemsg', obj.content_arr[5].content[0]);
            this.setState({ sharemsg: obj.content_arr[6].content[0] });
            consolepro.consolelog('rateapp', rateappurl);
            this.setState({ rateappurl: rateappurl });
          }
        } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false,
          );
          return false;
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false,
        );
      });
  };

  handleBackPress = () => {
    return true;
  };

  getProfileDetails = async () => {
    let user_details = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_details user_details', user_details);
    consolepro.consolelog(
      'user_details.actual_team_name.image',
      user_details.actual_team_name,
    );
    consolepro.consolelog(
      'user_details.actual_team_name.image',
      user_details.actual_team_name.image,
    );

    this.setState({
      userData: user_details,
      nationality_name: user_details.nationality_id.nationality_name,
      nationality_flag: user_details.nationality_id.nationality_image,
      email: user_details.email,
      experience: user_details.year_of_experiance,
      mobile: user_details.mobile,
      about: user_details.about,
      name: user_details.name,
      type: user_details.user_type,
      user_img: config.img_url + user_details.image,
      age: user_details.age,
      position_name: user_details.position_name,
      club_img: user_details.actual_team_name.image,
      height: user_details.height,
      weight: user_details.weight,
      player_notes: user_details.player_notes,
      have_in_national_team: user_details.have_in_national_team,
      others: user_details.others,
      allergies: user_details.allergies,
      allergies_text: user_details.allergies_text,
      injuries: user_details.injuries,
      injuries_text: user_details.injuries_text,
      other_medical_history: user_details.other_medical_history,
      other_medical_history_text: user_details.other_medical_history_text,
      skills_ids: user_details.skills_ids,
      surgeries: user_details.surgeries,
      surgeries_text: user_details.surgeries_text,
    });
    if (
      user_details.image != null ||
      user_details.image != 'NA' ||
      user_details.image != ''
    ) {
      this.setState({ user_image: user_details.image });
    }
  };

  //--------rate us ------------------==
  rate_app = () => {
    consolepro.consolelog('I am in rate app ');
    consolepro.consolelog('this.state.rateappurl)', this.state.rateappurl);

    Linking.openURL(this.state.rateappurl).catch(err =>
      alert('Please check for the Google Play Store'),
    );
  };

  //------------------function for share app message-------------------
  shareappbtn = () => {
    console.log(this.state.sharemsg);

    let shareOptions = {
      message: this.state.sharemsg,
      failOnCancel: false,
    };
    Share.open(shareOptions);
  };
  //--------for logout ---------//
  logoutbtn = () => {
    Alert.alert(
      Lang_chg.Logout_txt[config.language],
      Lang_chg.are_you_logout[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => {
            consolepro.consolelog('nothing');
          },
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => config.AppLogout(this.props.navigation),
        },
      ],
      { cancelable: false },
    );
  };

  getView = (item, index) => {
    let category_arr = this.state.headerList;
    for (let i = 0; i < category_arr.length; i++) {
      category_arr[i].status = false;
    }
    category_arr[index].status = !category_arr[index].status;
    let id = category_arr[index].id;
    consolepro.consolelog('category_arr', category_arr);
    consolepro.consolelog('id', id);
    this.setState({
      headerList: category_arr,
      tabId: id,
    });
  };

  open_to_new_opportunity = () => {
    let url = config.baseURL + 'player_open_to_new_opportunity.php';

    var data = new FormData();
    data.append('user_id', this.state.user_id);

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);

    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);

        if (obj.success == 'true') {
          this.getplayerdetails(1);
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == '0'
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
      });
  };

  render() {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
        <SafeAreaView style={{}}>
          <StatusBar
            hidden={false}
            //backgroundColor={Colors.back_color}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          <ScrollView
            style={{ backgroundColor: '#fff' }}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: (mobileW * 20) / 100,
            }}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}>
            <ImageBackground
              style={{
                height: (mobileW * 100) / 100,
                width: (mobileW * 100) / 100,
              }}
              source={{ uri: this.state.user_img }}>
              <LinearGradient
                colors={['#00000990', '#00000000']}
                start={{ x: 0, y: 0.6 }}
                end={{ x: 0, y: 0 }}
                style={{
                  height: (mobileW * 100) / 100,
                  width: (mobileW * 100) / 100,
                }}>
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    flexDirection: 'row',
                    bottom: 0,
                    position: 'absolute',
                  }}>
                  <View
                    style={{
                      width: (mobileW * 65) / 100,
                      //height:mobileW*20/100,
                    }}>
                    <Text
                      style={{
                        color: Colors.whiteColor,
                        fontFamily: Font.FontBold,
                        fontSize: (mobileW * 8) / 100,
                      }}>
                      {this.state.userData.name}, {this.state.userData.age}
                    </Text>
                    <Text
                      style={{
                        color: Colors.whiteColor,
                        fontFamily: Font.FontBold,
                        fontSize: (mobileW * 6) / 100,
                      }}>
                      {this.state.userData.position_name}
                    </Text>
                    <Image
                      style={{
                        height: (mobileW * 9) / 100,
                        width: (mobileW * 9) / 100,
                      }}
                      source={localimag.T_No}></Image>
                    {/* =========open to new opportunity btn start======== */}
                    {this.state.show_status == true && (
                      <View>
                        {this.state.open_to_status == 0 ? (
                          <TouchableOpacity
                            style={{ marginBottom: (mobileH * 0.3) / 100 }}
                            onPress={() => {
                              this.state.subscription_status == 0
                                ? this.props.navigation.replace(
                                  'SignupStep6BuySubscription',
                                  { pagenev: 1 },
                                )
                                : this.open_to_new_opportunity();
                            }}>
                            <LinearGradient
                              colors={['#729E39', '#8ABE46']}
                              start={{ x: 0, y: 0.6 }}
                              end={{ x: 0, y: 0 }}
                              style={{
                                height: (mobileW * 11) / 100,
                                width: (mobileW * 47) / 100,
                                borderRadius: (mobileW * 6) / 100,
                                marginVertical: (mobileW * 3) / 100,
                                //  backgroundColor:Colors.redColor,
                                //  marginBottom:mobileH*1/100,
                                justifyContent: 'center',
                              }}>
                              <Text
                                style={{
                                  color: Colors.whiteColor,
                                  fontFamily: Font.FontBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  textAlign: 'center',
                                }}>
                                {Lang_chg.openToNewOpertunity[config.language]}
                              </Text>
                            </LinearGradient>
                          </TouchableOpacity>
                        ) : (
                          <TouchableOpacity
                            onPress={() => {
                              this.state.subscription_status == 0
                                ? this.props.navigation.navigate(
                                  'SignupStep6BuySubscription',
                                  { pagenev: 1 },
                                )
                                : this.open_to_new_opportunity();
                            }}
                            style={{ marginBottom: (mobileH * 0.3) / 100 }}>
                            <LinearGradient
                              colors={['#2AB4FA', '#1F85C6']}
                              start={{ x: 0, y: 0 }}
                              end={{ x: 0, y: 0.6 }}
                              style={{
                                height: (mobileW * 11) / 100,
                                width: (mobileW * 47) / 100,
                                borderRadius: (mobileW * 6) / 100,
                                marginVertical: (mobileW * 3) / 100,
                                //  backgroundColor:Colors.redColor,
                                //  marginBottom:mobileH*1/100,
                                justifyContent: 'center',
                              }}>
                              <Text
                                style={{
                                  color: Colors.whiteColor,
                                  fontFamily: Font.FontBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  textAlign: 'center',
                                }}>
                                {Lang_chg.open[config.language]}
                              </Text>
                            </LinearGradient>
                          </TouchableOpacity>
                        )}
                      </View>
                    )}
                    {/* =========open to new opportunity btn end======== */}
                  </View>
                  <View
                    style={{
                      width: (mobileW * 35) / 100,
                      //height:mobileW*20/100,
                      marginBottom: (mobileW * 30) / 100,
                    }}>
                    <Image
                      style={{
                        height: (mobileW * 15) / 100,
                        width: (mobileW * 15) / 100,
                        alignSelf: 'center',
                      }}
                      source={{
                        uri: config.img_url + this.state.club_img,
                      }}></Image>
                  </View>
                </View>
              </LinearGradient>
            </ImageBackground>

            <View>
              {/* tab view start */}
              <View>
                <FlatList
                  data={this.state.headerList}
                  contentContainerStyle={{
                    marginTop: (mobileW * 7) / 100,
                    marginVertical: (mobileH * 1) / 100,
                  }}
                  numColumns={3}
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
                          paddingBottom: (mobileH * 1) / 100,
                          width: (mobileW * 33.5) / 100,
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
                      ]}>
                      <Text
                        style={{
                          textAlign: 'center',
                          fontFamily: Font.FontSemiBold,
                          color:
                            item.status == true
                              ? Colors.black_color
                              : Colors.Grey2,
                          fontSize: (mobileW * 3.5) / 100,
                        }}
                        numberOfLines={1}>
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  )}></FlatList>
              </View>
              {/* tab view end */}

              {/* profile tab start */}
              {this.state.tabId == 0 && (
                <View>
                  {/* general  start */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      backgroundColor: Colors.new_grey_color,
                      marginBottom: (mobileW * 3) / 100,
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <TouchableOpacity
                      onPress={() =>
                        this.setState({ generalTab: !this.state.generalTab })
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 75) / 100,
                        alignSelf: 'center',
                        paddingVertical:
                          Platform.OS == 'ios'
                            ? (mobileW * 3.2) / 100
                            : (mobileW * 2) / 100,
                      }}>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.general[config.language]}
                      </Text>
                      <Image
                        style={{
                          height: (mobileW * 4) / 100,
                          width: (mobileW * 4) / 100,
                          marginLeft: (mobileW * 2) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        source={
                          this.state.generalTab == true
                            ? localimag.up_arrow
                            : localimag.down
                        }></Image>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('EditGeneralinfo')
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 15) / 100,
                        alignSelf: 'center',
                        paddingTop: (mobileW * 2) / 100,
                        paddingBottom: (mobileW * 2) / 100,
                        justifyContent: 'center',
                      }}>
                      <Image
                        style={{
                          height: (mobileW * 3) / 100,
                          width: (mobileW * 3) / 100,
                          marginTop: (mobileW * 0.7) / 100,
                          marginRight: (mobileW * 1) / 100,
                        }}
                        source={localimag.NotePen}></Image>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3) / 100,
                        }}>
                        {Lang_chg.edit_txt[config.language]}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {/* general details view start*/}
                  {this.state.generalTab == true && (
                    <View>
                      {/* Nationality */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text style={styles.nameStyle}>
                            {Lang_chg.Nationality[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={{
                              uri:
                                config.img_url +
                                this.state.userData.nationality_image,
                            }}></Image>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.userData.nationality_name}
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* address */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text style={styles.nameStyle}>
                            {Lang_chg.location[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Text
                            onPress={() => {
                              this.state.userData.address != '' &&
                                Linking.openURL(
                                  'http://maps.google.com/?q=' +
                                  this.state.userData.address,
                                );
                            }}
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.userData.address}
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>

                      {/* Division */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text style={styles.nameStyle}>
                            {Lang_chg.Division[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.userData.division}
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* Birthday */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text style={styles.nameStyle}>
                            {Lang_chg.birthday[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.userData.dob}
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* Height */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text style={styles.nameStyle}>
                            {Lang_chg.Height[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.userData.height} Ft
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* Weight */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text style={styles.nameStyle}>
                            {Lang_chg.Weight[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.userData.weight} kg
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* -------------best profile------------- */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text style={styles.nameStyle}>
                            {Lang_chg.BestProfile[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.userData.best_profile_name}
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* experience */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text style={styles.nameStyle}>
                            {Lang_chg.YearOfExperience[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.userData.year_of_experiance} Years
                          </Text>
                        </View>
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* SoccerPlayerNotes */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        <Text
                          style={{
                            color: Colors.Grey2,
                            fontFamily: Font.FontBold,
                            fontSize: (mobileW * 3.5) / 100,
                            paddingVertical: (mobileW * 2) / 100,
                          }}>
                          {Lang_chg.SoccerPlayerNotes[config.language]}
                        </Text>
                        <Text
                          style={{
                            color: Colors.black_color,
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.5) / 100,
                            lineHeight: (mobileW * 5) / 100,
                            marginBottom: (mobileW * 3) / 100,
                          }}>
                          {this.state.userData.player_notes}
                        </Text>
                      </View>
                    </View>
                  )}
                  {/* general details view end*/}
                  {/* general end */}

                  {/* career  start */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      backgroundColor: Colors.new_grey_color,
                      marginBottom: (mobileW * 3) / 100,
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <TouchableOpacity
                      onPress={() =>
                        this.setState({ careerTab: !this.state.careerTab })
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 75) / 100,
                        alignSelf: 'center',
                        paddingVertical:
                          Platform.OS == 'ios'
                            ? (mobileW * 3.2) / 100
                            : (mobileW * 2) / 100,
                      }}>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.career[config.language]}
                      </Text>
                      <Image
                        style={{
                          height: (mobileW * 4) / 100,
                          width: (mobileW * 4) / 100,
                          marginLeft: (mobileW * 2) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        source={
                          this.state.careerTab == true
                            ? localimag.up_arrow
                            : localimag.down
                        }></Image>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('EditCarrer')
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 15) / 100,
                        alignSelf: 'center',
                        paddingTop: (mobileW * 2) / 100,
                        paddingBottom: (mobileW * 2) / 100,
                        justifyContent: 'center',
                      }}>
                      <Image
                        style={{
                          height: (mobileW * 3) / 100,
                          width: (mobileW * 3) / 100,
                          marginTop: (mobileW * 0.7) / 100,
                          marginRight: (mobileW * 1) / 100,
                        }}
                        source={localimag.NotePen}></Image>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3) / 100,
                        }}>
                        {Lang_chg.edit_txt[config.language]}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {this.state.careerTab == true && (
                    <View>
                      {/* Actual team Arr start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        <Text
                          style={{
                            color: Colors.black_color,
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.6) / 100,
                            marginTop: (mobileW * 0.5) / 100,
                          }}>
                          {Lang_chg.ActualTeam[config.language]}
                        </Text>
                      </View>

                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          //backgroundColor:Colors.offwhitebg,
                          backgroundColor: Colors.whiteColor,
                          height: (mobileW * 25) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 2) / 100,
                            backgroundColor:
                              this.state.userData.actual_team_name.club_color,
                            height: (mobileW * 25) / 100,
                            borderTopLeftRadius: (mobileW * 1) / 100,
                            borderBottomLeftRadius: (mobileW * 1) / 100,
                          }}></View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            opacity: 0.5,
                            backgroundColor:
                              this.state.userData.actual_team_name.club_color,
                            height: (mobileW * 25) / 100,
                            borderBottomRightRadius: (mobileW * 1) / 100,
                            borderTopRightRadius: (mobileW * 1) / 100,
                          }}>
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              flexDirection: 'row',
                              marginTop: (mobileW * 2) / 100,
                            }}>
                            <View style={{ width: (mobileW * 13) / 100 }}>
                              <Image
                                style={{
                                  height: (mobileW * 6) / 100,
                                  width: (mobileW * 6) / 100,
                                  alignSelf: 'center',
                                }}
                                source={{
                                  uri:
                                    config.img_url +
                                    this.state.userData.actual_team_name.image,
                                }}></Image>
                            </View>
                            <View style={{ width: (mobileW * 60) / 100 }}>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.7) / 100,
                                  marginTop: (mobileW * 0.5) / 100,
                                }}>
                                {this.state.userData.actual_team_name.name}
                              </Text>
                            </View>
                          </View>

                          <View
                            style={{
                              width: (mobileW * 80) / 100,
                              flexDirection: 'row',
                              marginTop: (mobileW * 5) / 100,
                              alignSelf: 'center',
                            }}>
                            <View style={{ width: (mobileW * 35) / 100 }}>
                              <Text
                                style={{
                                  color: Colors.Grey2,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3) / 100,
                                }}>
                                {Lang_chg.FromDate[config.language]}
                              </Text>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.4) / 100,
                                  marginTop: (mobileW * 0.5) / 100,
                                }}>
                                {this.state.userData.actual_team_from_date}
                              </Text>
                            </View>
                            <View
                              style={{
                                width: (mobileW * 10) / 100,
                                justifyContent: 'center',
                              }}>
                              <Image
                                style={{
                                  height: (mobileW * 4) / 100,
                                  width: (mobileW * 4) / 100,
                                  tintColor: Colors.black_color,
                                }}
                                source={localimag.leftArrow}></Image>
                            </View>

                            <View style={{ width: (mobileW * 35) / 100 }}>
                              <Text
                                style={{
                                  color: Colors.Grey2,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3) / 100,
                                }}>
                                {Lang_chg.ToDate[config.language]}
                              </Text>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.4) / 100,
                                  marginTop: (mobileW * 0.5) / 100,
                                }}>
                                {this.state.userData.actual_team_to_date}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>

                      {/* Actual team Arr end */}

                      {/* Previous team Arr start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        <Text
                          style={{
                            color: Colors.black_color,
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.6) / 100,
                            //marginTop:mobileW*0.5/100,
                          }}>
                          {Lang_chg.PreviousTeam[config.language]}
                        </Text>
                      </View>
                      <FlatList
                        data={this.state.userData.previous_team_id}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={
                          {
                            //paddingBottom: mobileW * 10 / 100
                          }
                        }
                        renderItem={({ item, index }) => (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              backgroundColor: Colors.whiteColor,
                              //  backgroundColor:item.club_color,
                              height: (mobileW * 25) / 100,
                              flexDirection: 'row',
                              marginBottom: (mobileW * 3) / 100,
                            }}>
                            <View
                              style={{
                                width: (mobileW * 2) / 100,
                                backgroundColor: item.club_color[0],
                                height: (mobileW * 25) / 100,
                                borderTopLeftRadius: (mobileW * 1) / 100,
                                borderBottomLeftRadius: (mobileW * 1) / 100,
                              }}></View>
                            <View
                              style={{
                                width: (mobileW * 90) / 100,
                                opacity: 0.4,
                                alignSelf: 'center',
                                backgroundColor: item.club_color[0],
                                height: (mobileW * 25) / 100,
                                borderBottomRightRadius: (mobileW * 1) / 100,
                                borderTopRightRadius: (mobileW * 1) / 100,
                              }}>
                              <View
                                style={{
                                  width: (mobileW * 90) / 100,
                                  flexDirection: 'row',
                                  marginTop: (mobileW * 2) / 100,
                                }}>
                                <View style={{ width: (mobileW * 13) / 100 }}>
                                  <Image
                                    style={{
                                      height: (mobileW * 6) / 100,
                                      width: (mobileW * 6) / 100,
                                      alignSelf: 'center',
                                    }}
                                    source={{
                                      uri: config.img_url + item.image,
                                    }}></Image>
                                </View>
                                <View style={{ width: (mobileW * 60) / 100 }}>
                                  <Text
                                    style={{
                                      color: Colors.black_color,
                                      fontFamily: Font.FontSemiBold,
                                      fontSize: (mobileW * 3.7) / 100,
                                      marginTop: (mobileW * 0.5) / 100,
                                    }}>
                                    {item.name}
                                  </Text>
                                </View>
                              </View>

                              <View
                                style={{
                                  width: (mobileW * 80) / 100,
                                  flexDirection: 'row',
                                  marginTop: (mobileW * 5) / 100,
                                  alignSelf: 'center',
                                }}>
                                <View style={{ width: (mobileW * 35) / 100 }}>
                                  <Text
                                    style={{
                                      color: Colors.Grey2,
                                      fontFamily: Font.FontSemiBold,
                                      fontSize: (mobileW * 3) / 100,
                                    }}>
                                    {Lang_chg.FromDate[config.language]}
                                  </Text>
                                  <Text
                                    style={{
                                      color: Colors.black_color,
                                      fontFamily: Font.FontSemiBold,
                                      fontSize: (mobileW * 3.4) / 100,
                                      marginTop: (mobileW * 0.5) / 100,
                                    }}>
                                    {item.previous_team_from_date}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 10) / 100,
                                    justifyContent: 'center',
                                  }}>
                                  <Image
                                    style={{
                                      height: (mobileW * 4) / 100,
                                      width: (mobileW * 4) / 100,
                                      tintColor: Colors.black_color,
                                    }}
                                    source={localimag.leftArrow}></Image>
                                </View>

                                <View style={{ width: (mobileW * 35) / 100 }}>
                                  <Text
                                    style={{
                                      color: Colors.Grey2,
                                      fontFamily: Font.FontSemiBold,
                                      fontSize: (mobileW * 3) / 100,
                                    }}>
                                    {Lang_chg.ToDate[config.language]}
                                  </Text>
                                  <Text
                                    style={{
                                      color: Colors.black_color,
                                      fontFamily: Font.FontSemiBold,
                                      fontSize: (mobileW * 3.4) / 100,
                                      marginTop: (mobileW * 0.5) / 100,
                                    }}>
                                    {item.previous_team_to_date}
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </View>
                        )}></FlatList>
                      {/* Previous team Arr end */}
                      {/* Extra start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        <Text
                          style={{
                            color: Colors.black_color,
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.6) / 100,
                            //marginTop:mobileW*0.5/100,
                            paddingVertical: (mobileW * 1) / 100,
                          }}>
                          {Lang_chg.Extra[config.language]}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          backgroundColor: Colors.whiteColor,
                          borderColor: Colors.greyColor,
                          borderWidth: 1,
                          borderRadius: (mobileW * 1) / 100,
                          marginBottom: (mobileH * 2) / 100,
                        }}>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            flexDirection: 'row',
                          }}>
                          <View
                            style={{
                              width: (mobileW * 75) / 100,
                              alignSelf: 'center',
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                              marginLeft: (mobileW * 2) / 100,
                            }}>
                            <Text style={styles.nameStyle}>
                              {Lang_chg.NationalTeam[config.language]}
                            </Text>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 15) / 100,
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                            }}>
                            {this.state.userData.have_in_national_team == 0 ? (
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  // textAlign:'center'
                                }}>
                                None
                              </Text>
                            ) : (
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  // textAlign:'center'
                                }}>
                                yes
                              </Text>
                            )}
                          </View>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 85) / 100,
                            height: (mobileW * 0.1) / 100,
                            backgroundColor: Colors.greyColor,
                            alignSelf: 'center',
                          }}></View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            flexDirection: 'row',
                          }}>
                          <View
                            style={{
                              width: (mobileW * 75) / 100,
                              alignSelf: 'center',
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                              marginLeft: (mobileW * 2) / 100,
                            }}>
                            <Text style={styles.nameStyle}>
                              {Lang_chg.others[config.language]}
                            </Text>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 15) / 100,
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                              //alignItems:'flex-end'
                            }}>
                            {this.state.userData.others == '' ? (
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  //textAlign:'center'
                                }}>
                                None
                              </Text>
                            ) : (
                              <Text
                                style={{
                                  width: '90%',
                                  marginRight: (mobileW * 4) / 100,
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  textAlign: 'right',
                                }}>
                                {this.state.userData.others}
                              </Text>
                            )}
                          </View>
                        </View>

                        <View></View>
                      </View>

                      {/* Extra end */}
                    </View>
                  )}
                  {/* career end */}

                  {/* mediaclHistory  start */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      backgroundColor: Colors.new_grey_color,
                      marginBottom: (mobileW * 3) / 100,
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <TouchableOpacity
                      onPress={() =>
                        this.setState({ mediHistory: !this.state.mediHistory })
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 75) / 100,
                        alignSelf: 'center',
                        paddingVertical:
                          Platform.OS == 'ios'
                            ? (mobileW * 3.2) / 100
                            : (mobileW * 2) / 100,
                      }}>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.mediaclHistory[config.language]}
                      </Text>
                      <Image
                        style={{
                          height: (mobileW * 4) / 100,
                          width: (mobileW * 4) / 100,
                          marginLeft: (mobileW * 2) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        source={
                          this.state.mediHistory == true
                            ? localimag.up_arrow
                            : localimag.down
                        }></Image>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('EditMedicalHistory')
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 15) / 100,
                        alignSelf: 'center',
                        paddingTop: (mobileW * 2) / 100,
                        paddingBottom: (mobileW * 2) / 100,
                        justifyContent: 'center',
                      }}>
                      <Image
                        style={{
                          height: (mobileW * 3) / 100,
                          width: (mobileW * 3) / 100,
                          marginTop: (mobileW * 0.7) / 100,
                          marginRight: (mobileW * 1) / 100,
                        }}
                        source={localimag.NotePen}></Image>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3) / 100,
                        }}>
                        {Lang_chg.edit_txt[config.language]}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {this.state.mediHistory == true && (
                    <View>
                      {/* ---------------------------- */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View
                            style={{
                              width: (mobileW * 58) / 100,
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                            }}>
                            <Text style={styles.nameStyle}>
                              {Lang_chg.injuries[config.language]}
                            </Text>
                          </View>
                          {this.state.userData.injuries == 0 && (
                            <View
                              style={{
                                width: (mobileW * 30) / 100,
                                paddingTop: (mobileW * 2) / 100,
                                paddingBottom: (mobileW * 2) / 100,
                                flexDirection: 'row',
                                justifyContent: 'flex-end',
                              }}>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  marginLeft: (mobileW * 1) / 100,
                                }}>
                                None
                              </Text>
                            </View>
                          )}
                        </View>
                        {this.state.userData.injuries != 0 && (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              paddingVertical: (mobileW * 2) / 100,
                              flexDirection: 'row',
                            }}>
                            <View style={{ flexDirection: 'row' }}>
                              <View
                                style={{
                                  width: (mobileW * 35) / 100,
                                  alignSelf: 'center',
                                  paddingVertical: (mobileW * 2) / 100,
                                  borderColor: Colors.Grey2,
                                  borderWidth: 1,
                                  borderRadius: (mobileW * 1) / 100,
                                  marginRight: (mobileW * 2) / 100,
                                }}>
                                <Text
                                  style={{
                                    color: Colors.lightBlck,
                                    fontFamily: Font.FontSemiBold,
                                    fontSize: (mobileW * 3.6) / 100,
                                    marginTop: (mobileW * 0.5) / 100,
                                    textAlign: 'center',
                                  }}>
                                  {this.state.userData.injuries_text}
                                </Text>
                              </View>
                            </View>
                          </View>
                        )}
                      </View>
                      {/* ---------------------------- */}

                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* ---------surgeries---------- */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          //   flexDirection:'row'
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View
                            style={{
                              width: (mobileW * 58) / 100,
                              //alignSelf:'center',
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                            }}>
                            <Text style={styles.nameStyle}>
                              {Lang_chg.surgeries[config.language]}
                            </Text>
                          </View>
                          {this.state.userData.surgeries == 0 && (
                            <View
                              style={{
                                width: (mobileW * 30) / 100,
                                paddingTop: (mobileW * 2) / 100,
                                paddingBottom: (mobileW * 2) / 100,
                                flexDirection: 'row',
                                justifyContent: 'flex-end',
                              }}>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  marginLeft: (mobileW * 1) / 100,
                                }}>
                                None
                              </Text>
                            </View>
                          )}
                        </View>
                        {this.state.userData.surgeries != 0 && (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              paddingVertical: (mobileW * 2) / 100,
                              flexDirection: 'row',
                            }}>
                            <View style={{ flexDirection: 'row' }}>
                              <View
                                style={{
                                  width: (mobileW * 35) / 100,
                                  alignSelf: 'center',
                                  paddingVertical: (mobileW * 2) / 100,
                                  borderColor: Colors.Grey2,
                                  borderWidth: 1,
                                  borderRadius: (mobileW * 1) / 100,
                                  marginRight: (mobileW * 2) / 100,
                                }}>
                                <Text
                                  style={{
                                    color: Colors.lightBlck,
                                    fontFamily: Font.FontSemiBold,
                                    fontSize: (mobileW * 3.6) / 100,
                                    marginTop: (mobileW * 0.5) / 100,
                                    textAlign: 'center',
                                  }}>
                                  {this.state.userData.surgeries_text}
                                </Text>
                              </View>
                            </View>
                          </View>
                        )}
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          //   flexDirection:'row'
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View
                            style={{
                              width: (mobileW * 58) / 100,
                              //alignSelf:'center',
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                            }}>
                            <Text style={styles.nameStyle}>
                              {Lang_chg.allergies[config.language]}
                            </Text>
                          </View>
                          {this.state.userData.allergies == 0 && (
                            <View
                              style={{
                                width: (mobileW * 30) / 100,
                                paddingTop: (mobileW * 2) / 100,
                                paddingBottom: (mobileW * 2) / 100,
                                flexDirection: 'row',
                                justifyContent: 'flex-end',
                              }}>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  marginLeft: (mobileW * 1) / 100,
                                }}>
                                None
                              </Text>
                            </View>
                          )}
                        </View>
                        {this.state.userData.allergies != 0 && (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              paddingVertical: (mobileW * 2) / 100,
                              flexDirection: 'row',
                            }}>
                            <View style={{ flexDirection: 'row' }}>
                              <View
                                style={{
                                  width: (mobileW * 35) / 100,
                                  alignSelf: 'center',
                                  paddingVertical: (mobileW * 2) / 100,
                                  borderColor: Colors.Grey2,
                                  borderWidth: 1,
                                  borderRadius: (mobileW * 1) / 100,
                                  marginRight: (mobileW * 2) / 100,
                                }}>
                                <Text
                                  style={{
                                    color: Colors.lightBlck,
                                    fontFamily: Font.FontSemiBold,
                                    fontSize: (mobileW * 3.6) / 100,
                                    marginTop: (mobileW * 0.5) / 100,
                                    textAlign: 'center',
                                  }}>
                                  {this.state.userData.allergies_text}
                                </Text>
                              </View>
                            </View>
                          </View>
                        )}
                      </View>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          //   flexDirection:'row'
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View
                            style={{
                              width: (mobileW * 58) / 100,
                              //alignSelf:'center',
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                            }}>
                            <Text style={styles.nameStyle}>
                              {Lang_chg.other[config.language]}
                            </Text>
                          </View>
                          {this.state.userData.other_medical_history == 0 && (
                            <View
                              style={{
                                width: (mobileW * 30) / 100,
                                paddingTop: (mobileW * 2) / 100,
                                paddingBottom: (mobileW * 2) / 100,
                                flexDirection: 'row',
                                justifyContent: 'flex-end',
                              }}>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  marginLeft: (mobileW * 1) / 100,
                                }}>
                                None
                              </Text>
                            </View>
                          )}
                        </View>
                        {this.state.userData.other_medical_history != 0 && (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              paddingVertical: (mobileW * 2) / 100,
                              flexDirection: 'row',
                            }}>
                            <View style={{ flexDirection: 'row' }}>
                              <View
                                style={{
                                  width: (mobileW * 35) / 100,
                                  alignSelf: 'center',
                                  paddingVertical: (mobileW * 2) / 100,
                                  borderColor: Colors.Grey2,
                                  borderWidth: 1,
                                  borderRadius: (mobileW * 1) / 100,
                                  marginRight: (mobileW * 2) / 100,
                                }}>
                                <Text
                                  style={{
                                    color: Colors.lightBlck,
                                    fontFamily: Font.FontSemiBold,
                                    fontSize: (mobileW * 3.6) / 100,
                                    marginTop: (mobileW * 0.5) / 100,
                                    textAlign: 'center',
                                  }}>
                                  {
                                    this.state.userData
                                      .other_medical_history_text
                                  }
                                </Text>
                              </View>
                            </View>
                          </View>
                        )}
                      </View>
                    </View>
                  )}
                  {/* mediaclHistory end */}

                  {/* skills  start */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      backgroundColor: Colors.new_grey_color,
                      marginBottom: (mobileW * 3) / 100,
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <TouchableOpacity
                      onPress={() =>
                        this.setState({ skillTab: !this.state.skillTab })
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 75) / 100,
                        alignSelf: 'center',
                        paddingVertical:
                          Platform.OS == 'ios'
                            ? (mobileW * 3.2) / 100
                            : (mobileW * 2) / 100,
                      }}>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.skills[config.language]}
                      </Text>
                      <Image
                        style={{
                          height: (mobileW * 4) / 100,
                          width: (mobileW * 4) / 100,
                          marginLeft: (mobileW * 2) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        source={
                          this.state.skillTab == true
                            ? localimag.up_arrow
                            : localimag.down
                        }></Image>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('EditSkills')
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 15) / 100,
                        alignSelf: 'center',
                        paddingTop: (mobileW * 2) / 100,
                        paddingBottom: (mobileW * 2) / 100,
                        justifyContent: 'center',
                      }}>
                      <Image
                        style={{
                          height: (mobileW * 3) / 100,
                          width: (mobileW * 3) / 100,
                          marginTop: (mobileW * 0.7) / 100,
                          marginRight: (mobileW * 1) / 100,
                        }}
                        source={localimag.NotePen}></Image>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3) / 100,
                        }}>
                        {Lang_chg.edit_txt[config.language]}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {this.state.skillTab == true && (
                    <View
                      style={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        alignSelf: 'center',
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        width: (mobileW * 90) / 100,
                        marginBottom: (mobileW * 3) / 100,
                      }}>
                      <FlatList
                        data={this.state.userData.skills_ids}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{}}
                        renderItem={({ item, index }) => (
                          <View
                            style={{
                              paddingHorizontal: (mobileW * 4) / 100,
                              paddingVertical: (mobileW * 2) / 100,
                              borderRadius: (mobileW * 8) / 100,
                              alignItems: 'center',
                              alignSelf: 'center',
                              justifyContent: 'center',
                              marginVertical: (mobileW * 1) / 100,
                              marginHorizontal: (mobileW * 0.7) / 100,
                              backgroundColor: '#E1ECD2',
                            }}>
                            <Text
                              style={{
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                              }}>
                              {item.skill_name}
                            </Text>
                          </View>
                        )}
                      />
                    </View>
                  )}
                  {/* skills end */}

                  {/* settings  start */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      backgroundColor: Colors.new_grey_color,
                      marginBottom: (mobileW * 3) / 100,
                    }}>
                    <TouchableOpacity
                      onPress={() =>
                        this.setState({ settingsTab: !this.state.settingsTab })
                      }
                      style={{
                        flexDirection: 'row',
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        paddingVertical:
                          Platform.OS == 'ios'
                            ? (mobileW * 3.2) / 100
                            : (mobileW * 2) / 100,
                      }}>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.settings[config.language]}
                      </Text>

                      <Image
                        style={{
                          height: (mobileW * 4) / 100,
                          width: (mobileW * 4) / 100,
                          marginLeft: (mobileW * 2) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}
                        source={
                          this.state.settingsTab == true
                            ? localimag.up_arrow
                            : localimag.down
                        }></Image>
                      <View></View>
                    </TouchableOpacity>
                  </View>
                  {this.state.settingsTab == true && (
                    <View>
                      {/* subscription History */}
                      <TouchableOpacity
                        onPress={() =>
                          this.props.navigation.navigate('SubscriptionHistory')
                        }
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.SubscriptionHistory[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={localimag.leftArrow}></Image>
                        </View>
                      </TouchableOpacity>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* payment History */}
                      <TouchableOpacity
                        onPress={() =>
                          this.props.navigation.navigate('P_PaymentHistory')
                        }
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.PaymentHistory[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={localimag.leftArrow}></Image>
                        </View>
                      </TouchableOpacity>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* change Password */}
                      {this.state.password_hide == false && (
                        <>
                          <TouchableOpacity
                            onPress={() =>
                              this.props.navigation.navigate('Changepassword')
                            }
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              paddingVertical: (mobileW * 2) / 100,
                              flexDirection: 'row',
                            }}>
                            <View
                              style={{
                                width: (mobileW * 58) / 100,
                                //alignSelf:'center',
                                paddingTop: (mobileW * 2) / 100,
                                paddingBottom: (mobileW * 2) / 100,
                              }}>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                }}>
                                {Lang_chg.changepassword_txt[config.language]}
                              </Text>
                            </View>
                            <View
                              style={{
                                width: (mobileW * 30) / 100,
                                paddingTop: (mobileW * 2) / 100,
                                paddingBottom: (mobileW * 2) / 100,
                                flexDirection: 'row',
                                justifyContent: 'flex-end',
                              }}>
                              <Image
                                style={{
                                  height: (mobileW * 3.7) / 100,
                                  width: (mobileW * 3.7) / 100,
                                  marginTop: (mobileW * 0.4) / 100,
                                }}
                                source={localimag.leftArrow}></Image>
                            </View>
                          </TouchableOpacity>
                          {/* line */}
                          <View
                            style={{
                              width: (mobileW * 100) / 100,
                              height: (mobileW * 0.5) / 100,
                              backgroundColor: Colors.lightGray,
                              //backgroundColor:Colors.theme_color,
                            }}></View>
                        </>
                      )}
                      {/* contact us */}
                      <TouchableOpacity
                        onPress={() =>
                          this.props.navigation.navigate('Contactus')
                        }
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.Contactus[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={localimag.leftArrow}></Image>
                        </View>
                      </TouchableOpacity>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* about us */}
                      <TouchableOpacity
                        onPress={() =>
                          this.props.navigation.navigate('Contentpage', {
                            pagename: Lang_chg.about_us_txt[config.language],
                            contentpage: 0,
                            type: this.state.type,
                          })
                        }
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.about_us_txt[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={localimag.leftArrow}></Image>
                        </View>
                      </TouchableOpacity>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* rate app */}
                      <TouchableOpacity
                        onPress={() => this.rate_app()}
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.rate_app[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={localimag.leftArrow}></Image>
                        </View>
                      </TouchableOpacity>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* share app */}
                      <TouchableOpacity
                        onPress={() => this.shareappbtn()}
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.share_app[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={localimag.leftArrow}></Image>
                        </View>
                      </TouchableOpacity>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* FAQ */}
                      {/* <TouchableOpacity 
                        style={{width:mobileW*90/100,
                                    alignSelf:'center',
                                    paddingVertical:mobileW*2/100,
                                    flexDirection:'row'
                                    }}>
                            <View  style={{ width:mobileW*58/100,
                                            //alignSelf:'center',
                                            paddingTop:mobileW*2/100,
                                            paddingBottom:mobileW*2/100,
                                            }}>
                                <Text style={{color:Colors.black_color,
                                            fontFamily:Font.FontSemiBold,
                                            fontSize:mobileW*3.5/100,
                                            }}>{Lang_chg.faq_txt[config.language]}
                                </Text>
                            </View>
                            <View  style={{ width:mobileW*30/100,
                                            paddingTop:mobileW*2/100,
                                            paddingBottom:mobileW*2/100,
                                            flexDirection:'row',
                                            justifyContent:'flex-end'

                                            }}>
                                <Image  style={{height:mobileW*3.7/100,
                                                width:mobileW*3.7/100,
                                            marginTop:mobileW*0.4/100,
                                            }}
                                            source={localimag.leftArrow}>
                                </Image>
                            </View>
                        </TouchableOpacity> */}
                      {/* terms and condition */}
                      <TouchableOpacity
                        onPress={() =>
                          this.props.navigation.navigate('Contentpage', {
                            pagename: Lang_chg.terms_txt[config.language],
                            contentpage: 2,
                            type: this.state.type,
                          })
                        }
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.terms_and_condition_txt[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={localimag.leftArrow}></Image>
                        </View>
                      </TouchableOpacity>
                      {/* line */}
                      <View
                        style={{
                          width: (mobileW * 100) / 100,
                          height: (mobileW * 0.5) / 100,
                          backgroundColor: Colors.lightGray,
                          //backgroundColor:Colors.theme_color,
                        }}></View>
                      {/* delete Account */}
                      <TouchableOpacity
                        onPress={() =>
                          this.props.navigation.navigate('DeleteAccount', {
                            type: this.state.user_type,
                          })
                        }
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          paddingVertical: (mobileW * 2) / 100,
                          flexDirection: 'row',
                          marginBottom: (mobileW * 1) / 100,
                        }}>
                        <View
                          style={{
                            width: (mobileW * 58) / 100,
                            //alignSelf:'center',
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                          }}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.delete_acc_txt[config.language]}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 30) / 100,
                            paddingTop: (mobileW * 2) / 100,
                            paddingBottom: (mobileW * 2) / 100,
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                          }}>
                          <Image
                            style={{
                              height: (mobileW * 3.7) / 100,
                              width: (mobileW * 3.7) / 100,
                              marginTop: (mobileW * 0.4) / 100,
                            }}
                            source={localimag.leftArrow}></Image>
                        </View>
                      </TouchableOpacity>
                    </View>
                  )}
                  {/* settings end */}
                  {/* logout btn start  */}
                  <TouchableOpacity
                    onPress={() => this.logoutbtn()}
                    style={{
                      width: (mobileW * 100) / 100,
                      backgroundColor: Colors.logoutRedColor,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        paddingVertical:
                          Platform.OS == 'ios'
                            ? (mobileW * 3.2) / 100
                            : (mobileW * 2) / 100,
                        backgroundColor: Colors.logoutRedColor,
                      }}>
                      <Text
                        style={{
                          color: Colors.whiteColor,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 4) / 100,
                        }}>
                        {Lang_chg.Logout_txt[config.language]}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  {/* logout btn end*/}
                </View>
              )}
              {/* profile tab end */}

              {/* news/video Tab start */}
              {this.state.tabId == 1 && (
                <View style={{}}>
                  {this.state.news_arr != 'NA' ? (
                    <FlatList
                      data={this.state.news_arr}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingBottom: (mobileH * 10) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <TouchableOpacity
                          onPress={() => {
                            item.type == 0
                              ? this.props.navigation.navigate('ViewImage', {
                                image: item?.image_thum,
                              })
                              : this.props.navigation.navigate('Video_play', {
                                thumbnail_img: item?.image_thum,
                                video: item?.photo_video,
                              });
                          }}
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            marginBottom: (mobileW * 3) / 100,
                            backgroundColor: Colors.whiteColor,
                            elevation: 5,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.1,
                            shadowRadius: 5,
                            borderBottomLeftRadius: (mobileW * 1) / 100,
                            borderBottomRightRadius: (mobileW * 1) / 100,
                            // borderColor: 'red',
                            //borderRadius: mobileW * 2 / 100,
                            //borderWidth: mobileW * 1 / 100,
                          }}>
                          <ImageBackground
                            imageStyle={{
                              borderTopLeftRadius: (mobileW * 1) / 100,
                              borderTopRightRadius: (mobileW * 1) / 100,
                            }}
                            style={{
                              height: (mobileW * 50) / 100,
                              width: (mobileW * 90) / 100,
                            }}
                            source={
                              item.type == 0
                                ? { uri: config.img_url + item.image_thum }
                                : { uri: config.img_url + item.image_thum }
                            }>
                            {item.type == 1 && (
                              <Image
                                style={{
                                  height: (mobileW * 7) / 100,
                                  width: (mobileW * 10) / 100,
                                  position: 'absolute',
                                  bottom: 0,
                                }}
                                source={localimag.playIcon}></Image>
                            )}
                          </ImageBackground>
                          <View
                            style={{
                              width: (mobileW * 85) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              style={{
                                color: Colors.black_color,
                                fontFamily: Font.FontBold,
                                fontSize: (mobileW * 4.5) / 100,
                                marginBottom: (mobileW * 1) / 100,
                                marginTop: (mobileW * 2) / 100,
                              }}>
                              {item.title}
                            </Text>
                            <Text
                              style={{
                                color: Colors.Grey1,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3) / 100,
                              }}>
                              {item.description}
                            </Text>
                            <Text
                              style={{
                                color: Colors.Grey1,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3) / 100,
                                paddingVertical: (mobileW * 2) / 100,
                              }}>
                              {item.createtime}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      )}></FlatList>
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        alignItems: 'center',
                        marginTop: (mobileH * 3) / 100,
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          color: Colors.black_color,
                          fontFamily: Font.FontMedium,
                        }}>
                        {Lang_chg.novideos[config.language]}
                      </Text>
                    </View>
                  )}

                  {/* <TouchableOpacity  style={{position:'absolute',
                                                top:mobileH*10/100,
                                                right:15,
                                                width:mobileW*40/100,
                                                top:this.state.news_arr !='NA'?(config.device_type=='ios'? mobileH * 55/ 100:mobileH*65/100):null
                                              }}
                     onPress={()=>this.props.navigation.navigate('Add_News_Videos')}>
                    <LinearGradient colors={['#729E39','#8ABE46' ]} 
                                        start={{ x: 0, y: 0.6 }} 
                                        end={{ x: 0, y: 0 }}
                                        style={{
                                                //height:mobileW*10/100,
                                                width:mobileW*40/100,
                                                borderRadius:mobileW*5/100,
                                                marginTop:mobileW*2/100,
                                                justifyContent:'center',

                                                flexDirection:'row',
                                                paddingVertical:mobileW*2.5/100
                                              }}>
                                         <Image  style={{height:mobileW*3/100,
                                                    width:mobileW*3/100,
                                                    marginTop:mobileW*0.5/100,
                                                    marginRight:mobileW*2/100
                                                   }}
                                            source={localimag.plus}>
                                        </Image>         
                                        <Text style={{color:Colors.whiteColor,
                                                      fontFamily:Font.FontBold,
                                                      fontSize:mobileW*3/100,
                                                      textAlign:'center'
                                                    }}>{Lang_chg.add_newsVideo[config.language]}</Text>
                    </LinearGradient>
                    </TouchableOpacity> */}
                </View>
              )}
              {/* news/video Tab end */}

              {/* Statistics Tab start */}
              {this.state.tabId == 2 && (
                <View>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      paddingVertical: (mobileW * 3) / 100,
                    }}>
                    {this.state.statics_arr != 'NA' ? (
                      <View
                        style={{
                          width: (mobileW * 70) / 100,
                          alignSelf: 'center',
                        }}>
                        <Text
                          style={{
                            fontFamily: Font.FontBold,
                            fontSize: (mobileW * 4) / 100,
                            color: Colors.black_color,
                            textAlign: 'right',
                            marginRight: (mobileW * 3) / 100,
                            //marginLeft:mobileW*20/100,
                          }}>
                          {Lang_chg.total_performence[config.language]}
                        </Text>
                      </View>
                    ) : (
                      <View
                        style={{
                          width: (mobileW * 70) / 100,
                          alignSelf: 'center',
                        }}></View>
                    )}
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('Contactus')
                      }
                      style={{
                        width: (mobileW * 30) / 100,
                        alignSelf: 'center',
                        alignItems: 'center',
                      }}>
                      <LinearGradient
                        colors={['#729E39', '#8ABE46']}
                        start={{ x: 0, y: 0.6 }}
                        end={{ x: 0, y: 0 }}
                        style={{
                          height: (mobileW * 6) / 100,
                          width: (mobileW * 21) / 100,
                          borderRadius: (mobileW * 5) / 100,
                          marginTop: (mobileW * 2) / 100,
                          justifyContent: 'center',
                          alignItems: 'center',
                          flexDirection: 'row',
                        }}>
                        <Image
                          style={{
                            height: (mobileW * 3.8) / 100,
                            width: (mobileW * 3.8) / 100,
                            // marginRight:mobileW*0.5/100,
                            resizeMode: 'contain',
                          }}
                          source={localimag.telephone}></Image>
                        <Text
                          style={{
                            color: Colors.whiteColor,
                            fontFamily: Font.FontBold,
                            fontSize: (mobileW * 2.4) / 100,
                            textAlign: 'center',
                          }}>
                          {Lang_chg.Contactus[config.language]}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                  {/* circle pregress bar start */}
                  {this.state.statics_arr != 'NA' ? (
                    <View>
                      <View
                        style={{
                          width: (mobileW * 50) / 100,
                          alignSelf: 'center',
                          alignItems: 'center',
                          //paddingVertical:mobileW*2/100
                        }}>
                        <ProgressCircle
                          percent={parseInt(
                            this.state.statics_arr.average_statics,
                          )}
                          radius={80}
                          borderWidth={8}
                          color={Colors.greentabbottom}
                          shadowColor={'#D9D9D9'}
                          bgColor="#fff">
                          <Text
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 8) / 100,
                              color: Colors.greentabbottom,
                            }}>
                            {this.state.statics_arr.average_statics}%
                          </Text>
                        </ProgressCircle>
                      </View>
                      {/* circle pregress bar end */}

                      {/* pregress bar  assists start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileW * 6) / 100,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View style={{ width: (mobileW * 76) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                              }}>
                              {Lang_chg.assists[config.language]}
                            </Text>
                          </View>
                          <View style={{ width: (mobileW * 10) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                                textAlign: 'right',
                              }}>
                              {parseInt(this.state.statics_arr.assists)}%
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'flex-start',
                            paddingVertical: (mobileW * 2) / 100,
                          }}>
                          <ProgressBar
                            progress={parseInt(this.state.statics_arr.assists)}
                            height={6}
                            backgroundColor={'#DD0741'}
                            trackColor={Colors.lightGray}
                            animated={false}
                          />
                        </View>
                      </View>
                      {/* pregress bar assists end */}
                      {/* pregress bar  goals start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View style={{ width: (mobileW * 76) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                              }}>
                              {Lang_chg.Goals[config.language]}
                            </Text>
                          </View>
                          <View style={{ width: (mobileW * 10) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                                textAlign: 'right',
                              }}>
                              {parseInt(this.state.statics_arr.goals)}%
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'flex-start',
                            paddingVertical: (mobileW * 2) / 100,
                          }}>
                          <ProgressBar
                            progress={parseInt(this.state.statics_arr.goals)}
                            height={6}
                            backgroundColor={'#5585FF'}
                            trackColor={Colors.lightGray}
                            animated={false}
                          />
                        </View>
                      </View>
                      {/* pregress bar goals end */}
                      {/* pregress bar  shots start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View style={{ width: (mobileW * 76) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                              }}>
                              {Lang_chg.shots[config.language]}
                            </Text>
                          </View>
                          <View style={{ width: (mobileW * 10) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                                textAlign: 'right',
                              }}>
                              {parseInt(this.state.statics_arr.shots)}%
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'flex-start',
                            paddingVertical: (mobileW * 2) / 100,
                          }}>
                          <ProgressBar
                            progress={parseInt(this.state.statics_arr.shots)}
                            height={6}
                            backgroundColor={'#C450FF'}
                            trackColor={Colors.lightGray}
                            animated={false}
                          />
                        </View>
                      </View>
                      {/* pregress bar shots end */}
                      {/* pregress bar  Appearances start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View style={{ width: (mobileW * 76) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                              }}>
                              {Lang_chg.Appearances[config.language]}
                            </Text>
                          </View>
                          <View style={{ width: (mobileW * 10) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                                textAlign: 'right',
                              }}>
                              {parseInt(this.state.statics_arr.apperances)}%
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'flex-start',
                            paddingVertical: (mobileW * 2) / 100,
                          }}>
                          <ProgressBar
                            progress={parseInt(
                              this.state.statics_arr.apperances,
                            )}
                            height={6}
                            backgroundColor={'#2D7748'}
                            trackColor={Colors.lightGray}
                            animated={false}
                          />
                        </View>
                      </View>
                      {/* pregress bar Appearances end */}
                      {/* pregress bar  goal_Saved start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View style={{ width: (mobileW * 76) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                              }}>
                              {Lang_chg.goal_Saved[config.language]}
                            </Text>
                          </View>
                          <View style={{ width: (mobileW * 10) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                                textAlign: 'right',
                              }}>
                              {parseInt(this.state.statics_arr.goalsaved)}%
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'flex-start',
                            paddingVertical: (mobileW * 2) / 100,
                          }}>
                          <ProgressBar
                            progress={parseInt(
                              this.state.statics_arr.goalsaved,
                            )}
                            height={6}
                            backgroundColor={'#FDE100'}
                            trackColor={Colors.lightGray}
                            animated={false}
                          />
                        </View>
                      </View>
                      {/* pregress bar goal_Saved end */}
                      {/* pregress bar  maximum_speed start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View style={{ width: (mobileW * 76) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                              }}>
                              {Lang_chg.maximum_speed[config.language]}
                            </Text>
                          </View>
                          <View style={{ width: (mobileW * 10) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                                textAlign: 'right',
                              }}>
                              {parseInt(this.state.statics_arr.maximumspeed)}%
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'flex-start',
                            paddingVertical: (mobileW * 2) / 100,
                          }}>
                          <ProgressBar
                            progress={parseInt(
                              this.state.statics_arr.maximumspeed,
                            )}
                            height={6}
                            backgroundColor={'#253D7C'}
                            trackColor={Colors.lightGray}
                            animated={false}
                          />
                        </View>
                      </View>
                      {/* pregress bar maximum_speed end */}
                      {/* pregress bar  dis_covered start */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileW * 4) / 100,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                          <View style={{ width: (mobileW * 76) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                              }}>
                              {Lang_chg.dis_covered[config.language]}
                            </Text>
                          </View>
                          <View style={{ width: (mobileW * 10) / 100 }}>
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.3) / 100,
                                color: Colors.black_color,
                                textAlign: 'right',
                              }}>
                              {parseInt(this.state.statics_arr.distancecovered)}
                              %
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'flex-start',
                            paddingVertical: (mobileW * 2) / 100,
                          }}>
                          <ProgressBar
                            progress={parseInt(
                              this.state.statics_arr.distancecovered,
                            )}
                            height={6}
                            backgroundColor={'#A2D6F4'}
                            trackColor={Colors.lightGray}
                            animated={false}
                          />
                        </View>
                      </View>
                      {/* pregress bar dis_covered end */}
                    </View>
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        alignItems: 'center',
                        marginTop: (mobileH * 15) / 100,
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 4) / 100,
                          color: Colors.black_color,
                          fontFamily: Font.FontMedium,
                        }}>
                        No statistics available
                      </Text>
                    </View>
                  )}
                </View>
              )}
              {/* Statistics Tab end */}
              {/*  */}
            </View>
          </ScrollView>
          {/* <TouchableOpacity  style={{position:'absolute',
                                                // bottom:mobileH*20/100,
                                                right:15,
                                                width:mobileW*40/100,
                                                top:config.device_type=='ios'? mobileH * 55/ 100:mobileH*65/100,
                                              }}
                     onPress={()=>this.props.navigation.navigate('Add_News_Videos')}>
                    <LinearGradient colors={['#729E39','#8ABE46' ]} 
                                        start={{ x: 0, y: 0.6 }} 
                                        end={{ x: 0, y: 0 }}
                                        style={{
                                                //height:mobileW*10/100,
                                                width:mobileW*40/100,
                                                borderRadius:mobileW*5/100,
                                                marginTop:mobileW*2/100,
                                                justifyContent:'center',

                                                flexDirection:'row',
                                                paddingVertical:mobileW*2.5/100
                                              }}>
                                         <Image  style={{height:mobileW*3/100,
                                                    width:mobileW*3/100,
                                                    marginTop:mobileW*0.5/100,
                                                    marginRight:mobileW*2/100
                                                   }}
                                            source={localimag.plus}>
                                        </Image>         
                                        <Text style={{color:Colors.whiteColor,
                                                      fontFamily:Font.FontBold,
                                                      fontSize:mobileW*3/100,
                                                      textAlign:'center'
                                                    }}>{Lang_chg.add_newsVideo[config.language]}</Text>
                    </LinearGradient>
                    </TouchableOpacity> */}
        </SafeAreaView>
        {this.state.tabId == 1 && (
          <TouchableOpacity
            style={{
              position: 'absolute',
              bottom: (mobileH * 12) / 100,
              right: 10,
              width: (mobileW * 40) / 100,
              // top:this.state.news_arr !='NA'?(config.device_type=='ios'? mobileH * 55/ 100:mobileH*65/100):null
            }}
            onPress={() => this.props.navigation.navigate('Add_News_Videos')}>
            <LinearGradient
              colors={['#729E39', '#8ABE46']}
              start={{ x: 0, y: 0.6 }}
              end={{ x: 0, y: 0 }}
              style={{
                //height:mobileW*10/100,
                width: (mobileW * 40) / 100,
                borderRadius: (mobileW * 5) / 100,
                marginTop: (mobileW * 2) / 100,
                justifyContent: 'center',

                flexDirection: 'row',
                paddingVertical: (mobileW * 2.5) / 100,
              }}>
              <Image
                style={{
                  height: (mobileW * 3) / 100,
                  width: (mobileW * 3) / 100,
                  marginTop: (mobileW * 0.5) / 100,
                  marginRight: (mobileW * 2) / 100,
                }}
                source={localimag.plus}></Image>
              <Text
                style={{
                  color: Colors.whiteColor,
                  fontFamily: Font.FontBold,
                  fontSize: (mobileW * 3) / 100,
                  textAlign: 'center',
                }}>
                {Lang_chg.add_newsVideo[config.language]}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
        <Footer
          activepage="PlayerProfile"
          usertype={1}
          footerpage={[
            {
              fname: 'Home',
              name: 'PlayerHome',
              image: localimag.homeinactive_icon,
              activeimage: localimag.homeactive_icon,
            },
            {
              fname: 'Clubs',
              name: 'Club',
              image: localimag.clubinactive_icon,
              activeimage: localimag.clubactive_icon,
            },
            {
              fname: 'Recruiters',
              name: 'Recruiters',
              image: localimag.Recruitersinactive_icon,
              activeimage: localimag.Recruitersactive_icon,
            },
            {
              fname: 'Proposals',
              name: 'Proposals',
              image: localimag.proposalinactive_icon,
              activeimage: localimag.propasolactive_icon,
            },
            {
              fname: 'Profile',
              name: 'PlayerProfile',
              image: localimag.profileinactive_icon,
              activeimage: localimag.profileactive_icon,
            },
          ]}
          navigation={this.props.navigation}
          imagestyle1={{
            width: (mobileW * 5) / 100,
            height: (mobileW * 5) / 100,
            backgroundColor: Colors.whiteColor,
            countcolor: 'red',
            countbackground: 'red',
          }}
          count_inbox={true}
        />
      </View>
    );
  }
}
export default PlayerProfile;

const styles = StyleSheet.create({
  nameStyle: {
    color: Colors.Grey2,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 3.4) / 100,
  },
});
