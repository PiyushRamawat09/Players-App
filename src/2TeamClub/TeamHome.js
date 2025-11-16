import React, {Component} from 'react';
import {
  Text,
  BackHandler,
  Linking,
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
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import FooterTeam from '../Provider/FooterTeam';
import LinearGradient from 'react-native-linear-gradient';
import OneSignal from 'react-native-onesignal';
import {pushnotification} from '../Provider/Pushnotificationredirection';
import Carousel from 'react-native-banner-carousel';

class TeamHome extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      imageArr: [
        {id: 0, img: localimag.boy4},
        {id: 1, img: localimag.boy4},
        {id: 2, img: localimag.boy4},
      ],
      banner_arr: 'NA',
      user_id: '',
      club_name: '',
      club_img: '',
      stadium_image: '',
      stadium_name: '',
      nationality_image: '',
      nationality_name: '',
      project_arr: 'NA',
      player_arr: '',
      recruiter_arr: '',
      loading: 0,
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
    this.focusListener = this.props.navigation.addListener('focus', () => {
      this.setProfile();
      setTimeout(() => {
        this.getclubHome(1);
      }, 500);
      this.getbanner(1);
    });
    this.setProfile();
    setTimeout(() => {
      this.getclubHome(0);
    }, 700);
    this.getbanner(1);

    pushnotification.redirectfun(this.props);
    OneSignal.setNotificationWillShowInForegroundHandler(notifReceivedEvent => {
      consolepro.consolelog('notifReceivedEvent', notifReceivedEvent);

      this.onReceived(notifReceivedEvent);
    });
  }

  onReceived = async openResult => {
    var datajson = openResult.notification.additionalData.action_json;
    let result = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('result', result);
    if (result != null) {
      var user_type = result.user_type;
    }
    console.log('check come', datajson);
    var chat_user = datajson.user_id;
    setTimeout(() => {
      if (datajson.action == 'video_chat') {
        this.props.navigation.navigate('T_VideoCall', {
          other_user_id: datajson.other_user_id,
          proposal_id: datajson.proposal_id,
          room_id: datajson.room_id,
          status: 'income',
          token: datajson.token,
          video_call_id: datajson.action_id,
        });
      }

      if (datajson.action == 'video_call_end') {
        if (user_type == 2) {
          this.props.navigation.navigate('TeamHome');
        } else {
          this.props.navigation.navigate('PlayerHome');
        }
      }
    }, 600);
  };

  getclubHome = async page => {
    let user_id = await localStorage.getItemString('user_id');

    url = config.baseURL + 'club_home.php?user_id=' + user_id;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({refresh: false, loading: 1});
          if (obj.notification_count > 0) {
            global.notification_count_1 = obj.notification_count;
          }
          var data = obj.project_arr;
          if (data != 'NA') {
            this.setState({project_arr: data});
          } else {
            this.setState({project_arr: 'NA'});
          }
          var data = obj.player_arr;
          if (data != 'NA') {
            this.setState({player_arr: data});
          } else {
            this.setState({player_arr: 'NA'});
          }
          var data = obj.recruiter_arr;
          if (data != 'NA') {
            this.setState({recruiter_arr: data, recruiter_arr1: data});
          } else {
            this.setState({recruiter_arr: 'NA', recruiter_arr1: 'NA'});
          }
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
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false,
        );
      });
  };

  getbanner = async page => {
    let user_id = await localStorage.getItemString('user_id');

    url = config.baseURL + 'banner.php?user_id=' + user_id;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({refresh: false});

          var data = obj.banner_arr;
          if (data != 'NA') {
            this.setState({banner_arr: data});
          } else {
            this.setState({banner_arr: 'NA'});
          }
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
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false,
        );
      });
  };

  setProfile = async () => {
    let user_arr = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_arr', user_arr);
    if (user_arr != null) {
      this.setState({
        user_id: user_arr.user_id,
        club_name: user_arr.name,
        club_img: user_arr.image,
        stadium_image: user_arr.stadium_image,
        stadium_name: user_arr.stadium_name,
        nationality_image: user_arr.nationality_image,
        nationality_name: user_arr.nationality_name,
      });
    }
  };

  //    for backhandler
  handleBackPress = () => {
    Alert.alert(
      Lang_chg.exit_txt[config.language],
      Lang_chg.do_you_want_exit_txt[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => consolepro.consolelog('Cancel Pressed'),
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => BackHandler.exitApp(),
        },
      ],
      {
        cancelable: false,
      },
    ); // works best when the goBack is async
    return true;
  };

  saveplayer = async (item, index) => {
    // let url = config.baseURL + "recruiter_save_unsave.php";
    let user_id = await localStorage.getItemString('user_id');
    let url =
      config.baseURL +
      'recruiter_save_unsave.php?user_id=' +
      user_id +
      '&other_user_id=' +
      item.user_id +
      '&user_type=' +
      1;

    consolepro.consolelog('url', url);

    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog('run', obj);
        if (obj.success == 'true') {
          var msg = obj.msg;
          var player_arr = this.state.player_arr;
          for (let i = 0; i < player_arr.length; i++) {
            if (player_arr[i].user_id == item.user_id) {
              if (player_arr[i].saved_status == 0) {
                player_arr[i].saved_status = 1;
              } else {
                player_arr[i].saved_status = 0;
              }
              // player_arr[i].saved_status = !player_arr[i].saved_status
            }
          }

          this.setState({
            player_arr: player_arr,
          });
          this.getclubHome(1);

          if (obj.save_status == 'save') {
            msgProvider.toast(msg[config.language], 'center');
          }
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == '0'
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }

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
      });
  };

  checkfreindstatus = async item => {
    consolepro.consolelog('chat item', item);
    this.props.navigation.navigate('Chat', {
      chatdata: {
        other_user_id: item.user_id,
        other_user_name: item.name,
        image: config.img_url + item.image,
        blockstatus: 'no',
      },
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
          <ImageBackground
            source={{uri: config.img_url + this.state.stadium_image}}
            imageStyle={{
              borderBottomLeftRadius: (mobileW * 4) / 100,
              borderBottomRightRadius: (mobileW * 4) / 100,
            }}
            style={{height: (mobileW * 50) / 100, width: mobileW}}>
            <TouchableOpacity
              style={{
                width: (mobileW * 90) / 100,
                marginTop: (mobileW * 10) / 100,
                marginBottom: (mobileW * 3) / 100,
              }}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 20) / 100,
                  height: (mobileW * 10) / 100,
                }}
                source={localimag.LOGO}></Image>
            </TouchableOpacity>
            <View
              style={{
                paddingVertical: (mobileH * 2) / 100,
                width: (mobileW * 90) / 100,
                flexDirection: 'row',
              }}>
              <View
                style={{
                  width: (mobileW * 20) / 100,
                  alignSelf: 'center',
                  alignItems: 'center',
                }}>
                <Image
                  source={{uri: config.img_url + this.state.club_img}}
                  style={{
                    height: (mobileW * 15) / 100,
                    width: (mobileW * 15) / 100,
                    //borderRadius:mobileW*6/100,
                  }}
                />
              </View>
              <View
                style={{
                  width: (mobileW * 50) / 100,
                  alignSelf: 'center',
                  flexDirection: 'row',
                }}>
                <View
                  style={{width: (mobileW * 53) / 100, alignSelf: 'center'}}>
                  <Text
                    style={{
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.white_color,
                      marginTop: (mobileH * 0.5) / 100,
                    }}>
                    {this.state.club_name}
                  </Text>
                  <View style={{flexDirection: 'row'}}>
                    <View style={{width: (mobileW * 5) / 100}}>
                      <Image
                        source={{
                          uri: config.img_url + this.state.nationality_image,
                        }}
                        style={{
                          height: (mobileW * 3.4) / 100,
                          width: (mobileW * 3.4) / 100,
                          marginTop: (mobileW * 1) / 100,
                        }}></Image>
                    </View>
                    <View style={{}}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3) / 100,
                          fontFamily: Font.FontSemiBold,
                          color: Colors.whiteColor,
                          marginTop: (mobileH * 0.5) / 100,
                        }}>
                        {this.state.nationality_name}
                      </Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => this.props.navigation.navigate('T_Profile')}
                  style={{
                    width: (mobileW * 10) / 100,
                    // alignSelf:'center',
                    alignItems: 'flex-end',
                    margintop: (mobileW * 2) / 100,
                  }}>
                  <Image
                    source={localimag.profilewhite}
                    style={{
                      height: (mobileW * 5) / 100,
                      width: (mobileW * 5) / 100,
                      marginTop: (mobileW * 1) / 100,
                    }}></Image>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => this.props.navigation.navigate('Notification')}
                  style={{
                    width: (mobileW * 10) / 100,
                    // alignSelf:'center',
                    alignItems: 'flex-end',
                    margintop: (mobileW * 2) / 100,
                  }}>
                  {/* {global.notification_count_1>0 ?}       */}
                  <Image
                    source={
                      global.notification_count_1 > 0
                        ? localimag.notification_icon
                        : localimag.bell_white
                    }
                    style={{
                      height: (mobileW * 5) / 100,
                      width: (mobileW * 5) / 100,
                      marginTop: (mobileW * 1) / 100,
                    }}></Image>
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
          {this.state.loading == 1 && (
            <ScrollView
              style={{backgroundColor: '#fff'}}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: (mobileH * 40) / 100,
              }}
              keyboardDismissMode="interactive"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}>
              <View style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                <View
                  style={[
                    styles.justifyContentStyle,
                    {marginTop: (mobileW * 6) / 100},
                  ]}>
                  <Text style={styles.Labeltxt}>
                    {Lang_chg.RecentProposal[config.language]}
                  </Text>
                  {this.state.project_arr != 'NA' && (
                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPress={() => {
                        this.props.navigation.navigate('T_proposals');
                      }}>
                      <Text style={styles.ViewAlltxt}>
                        {Lang_chg.ViewAll[config.language]}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                {this.state.project_arr != 'NA' ? (
                  <>
                    {this.state.project_arr.map(data => {
                      return (
                        <TouchableOpacity
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                          }}
                          activeOpacity={0.9}
                          onPress={() =>
                            this.props.navigation.navigate(
                              'T_ProposalsDetail',
                              {
                                proposal_id: 0,
                                project_id: data.project_id,
                                proposal_type: 2,
                              },
                            )
                          }>
                          <LinearGradient
                            colors={['#E2EDD3', Colors.whiteColor]}
                            start={{x: 0, y: 0}}
                            end={{x: 0, y: 1}}
                            style={{
                              backgroundColor: Colors.whiteColor,
                              elevation: Font.elevation,
                              shadowColor: '#000',
                              shadowOffset: {width: 1, height: 1},
                              shadowOpacity: 0.1,
                              shadowRadius: 5,
                              marginTop: (mobileH * 1) / 100,
                              paddingVertical: (mobileH * 2) / 100,
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              borderWidth: 1,
                              borderColor: Colors.lightGreen1,
                              borderRadius: (mobileW * 1.5) / 100,
                            }}>
                            <View
                              style={{
                                width: (mobileW * 80) / 100,
                                alignSelf: 'center',
                              }}>
                              <View
                                style={{
                                  width: (mobileW * 80) / 100,
                                  alignSelf: 'center',
                                }}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3.8) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.greentabbottom,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}>
                                  {data.position_name}
                                </Text>
                              </View>
                            </View>
                            <View
                              style={{
                                width: (mobileW * 80) / 100,
                                alignSelf: 'center',
                                flexDirection: 'row',
                                marginTop: (mobileW * 1) / 100,
                              }}>
                              <View style={{width: (mobileW * 6) / 100}}>
                                <Image
                                  source={localimag.calanderGray}
                                  style={{
                                    height: (mobileW * 4) / 100,
                                    width: (mobileW * 4) / 100,
                                    marginTop: (mobileW * 1) / 100,
                                  }}></Image>
                              </View>
                              <View style={{width: (mobileW * 60) / 100}}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3) / 100,
                                    fontFamily: Font.FontMedium,
                                    color: Colors.Grey1,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}>
                                  {data.from_date_get} to {data.to_date_get}
                                </Text>
                              </View>
                            </View>
                            <View
                              style={{
                                width: (mobileW * 80) / 100,
                                alignSelf: 'center',
                                flexDirection: 'row',
                                marginTop: (mobileW * 1) / 100,
                              }}>
                              <View style={{width: (mobileW * 6) / 100}}>
                                <Image
                                  source={localimag.soccer_playerGray}
                                  style={{
                                    height: (mobileW * 4) / 100,
                                    width: (mobileW * 4) / 100,
                                    marginTop: (mobileW * 1) / 100,
                                  }}></Image>
                              </View>
                              <View style={{width: (mobileW * 60) / 100}}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3) / 100,
                                    fontFamily: Font.FontMedium,
                                    color: Colors.Grey1,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}>
                                  {data.age} Y/O
                                </Text>
                              </View>
                            </View>
                            <View
                              style={{
                                width: (mobileW * 80) / 100,
                                alignSelf: 'center',
                                flexDirection: 'row',
                                marginTop: (mobileW * 1) / 100,
                              }}>
                              <Text
                                numberOfLines={2}
                                style={{
                                  fontSize: (mobileW * 3) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: Colors.Grey1,
                                  marginTop: (mobileH * 0.5) / 100,
                                }}>
                                {data.project_description}
                              </Text>
                            </View>
                            <View
                              style={{
                                width: (mobileW * 80) / 100,
                                alignSelf: 'center',
                                flexDirection: 'row',
                                marginTop: (mobileW * 4) / 100,
                              }}>
                              <View
                                style={{
                                  width: (mobileW * 50) / 100,
                                  alignSelf: 'center',
                                }}>
                                {data.player_requested_arr != 'NA' && (
                                  <FlatList
                                    data={data.player_requested_arr}
                                    horizontal={true}
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{
                                      paddingRight: (mobileW * 4) / 100,
                                    }}
                                    renderItem={({item, index}) => (
                                      <View style={{}}>
                                        {/* -----------Images---------- */}
                                        <View
                                          style={{
                                            flexDirection: 'row',
                                            alignSelf: 'center',
                                            alignItems: 'center',
                                            width: (mobileW * 5) / 100,
                                          }}>
                                          {index == 2 ? (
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
                                              }}>
                                              <Text
                                                style={{
                                                  fontFamily: Font.FontMedium,
                                                  fontSize:
                                                    (mobileW * 4.5) / 100,
                                                  color: Colors.whiteColor,
                                                  textAlign: 'center',
                                                  marginTop:
                                                    (mobileW * 1) / 100,
                                                }}>
                                                +3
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
                                              }}></Image>
                                          )}
                                          {/* ----------------- */}
                                        </View>
                                      </View>
                                    )}
                                  />
                                )}
                              </View>
                              <TouchableOpacity
                                style={{
                                  width: (mobileW * 30) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                }}
                                onPress={() =>
                                  this.props.navigation.navigate(
                                    'T_ProposalsDetail',
                                    {
                                      proposal_id: 0,
                                      project_id: data.project_id,
                                      proposal_type: 2,
                                    },
                                  )
                                }
                                activeOpacity={0.8}>
                                <LinearGradient
                                  style={{
                                    paddingVertical: (mobileH * 0.8) / 100,
                                    alignSelf: 'flex-end',
                                    borderRadius: (mobileW * 8) / 100,
                                    width: (mobileW * 25) / 100,
                                  }}
                                  start={{x: 1, y: 0}}
                                  end={{x: 1, y: 1}}
                                  colors={[
                                    Colors.ButtonGreen,
                                    Colors.ButtonYellow,
                                  ]}>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.8) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.whiteColor,
                                      textAlign: 'center',
                                    }}>
                                    {Lang_chg.viewProfiles[config.language]}
                                  </Text>
                                </LinearGradient>
                              </TouchableOpacity>
                            </View>
                          </LinearGradient>
                        </TouchableOpacity>
                      );
                    })}
                  </>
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
                      {Lang_chg.noproposal[config.language]}
                    </Text>
                  </View>
                )}

                {/* banner start */}
                <View style={{width: mobileW}}>
                  {this.state.banner_arr != 'NA' && (
                    <Carousel
                      autoplay
                      style={{
                        borderRadius: 20,
                      }}
                      autoplayTimeout={5000}
                      showsPageIndicator={false}
                      loop
                      index={0}
                      pageIndicatorStyle={{backgroundColor: '#c3c3c3'}}
                      activePageIndicatorStyle={{
                        backgroundColor: Colors.theme_color,
                        width: 10,
                        height: 10,
                        alignSelf: 'center',
                        borderRadius: 2,
                      }}
                      pageSize={(mobileW * 95) / 100}>
                      {this.state.banner_arr.map((item, index) => {
                        return (
                          <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={() => {
                              item.url != 'NA',
                                Linking.openURL(
                                  'https://11playrs.com/app/admin/manage_banner.php',
                                ).catch(err => alert('Please check Link'));
                            }}
                            style={{
                              width: mobileW,
                              paddingVertical: (mobileH * 1) / 100,
                              borderRadius: (mobileW * 1) / 100,
                              marginTop: (mobileH * 1) / 100,
                            }}>
                            <Image
                              style={{
                                width: (mobileW * 90) / 100,
                                height: (mobileW * 35) / 100,
                                borderRadius: (mobileW * 1) / 100,
                              }}
                              source={{
                                uri: config.img_url3 + item.image,
                              }}></Image>
                          </TouchableOpacity>
                        );
                      })}
                    </Carousel>
                  )}
                </View>
                {/* banner end */}
                {/* -----------------recomendedPlayers--------------------- */}
                <View
                  style={[
                    styles.justifyContentStyle,
                    {marginTop: (mobileH * 3) / 100},
                  ]}>
                  <Text style={styles.Labeltxt}>
                    {Lang_chg.recomendedPlayers[config.language]}
                  </Text>
                  {this.state.player_arr != 'NA' && (
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('T_Players')
                      }>
                      <Text style={styles.ViewAlltxt}>
                        {Lang_chg.ViewAll[config.language]}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                <View style={{marginTop: (mobileH * 2) / 100}}>
                  {this.state.player_arr != 'NA' ? (
                    <FlatList
                      data={this.state.player_arr}
                      horizontal={true}
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{}}
                      renderItem={({item, index}) => (
                        <View
                          style={{
                            width: (mobileW * 45) / 100,
                            alignSelf: 'center',
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          <TouchableOpacity
                            //   onPress={()=>this.props.navigation.navigate('T_PlayersDeatil',{"player_id":item.user_id,'project_id':0})}
                            onPress={() =>
                              this.props.navigation.navigate(
                                'T_PlayersDeatil',
                                {
                                  player_id: item.user_id,
                                  item: 0,
                                  project_id: 0,
                                },
                              )
                            }
                            activeOpacity={0.8}
                            style={styles.RecruiterView}>
                            <View style={styles.RecruiterView1}>
                              <View
                                style={{
                                  width: (mobileW * 5) / 100,
                                  alignSelf: 'flex-end',
                                }}>
                                <TouchableOpacity
                                  style={{
                                    height: (mobileW * 5) / 100,
                                    width: (mobileW * 5) / 100,
                                  }}
                                  activeOpacity={1}
                                  onPress={() => this.saveplayer(item, index)}>
                                  {item.save_status == 0 ? (
                                    <Image
                                      source={localimag.BookmarkIcon}
                                      style={{
                                        height: (mobileW * 5) / 100,
                                        width: (mobileW * 5) / 100,
                                        borderRadius: (mobileW * 10) / 100,
                                      }}
                                    />
                                  ) : (
                                    <Image
                                      source={localimag.BookmarkIcon}
                                      style={{
                                        height: (mobileW * 5) / 100,
                                        width: (mobileW * 5) / 100,
                                        borderRadius: (mobileW * 10) / 100,
                                        tintColor: Colors.greentabbottom,
                                      }}
                                    />
                                  )}
                                </TouchableOpacity>
                              </View>
                              <Image
                                source={
                                  item.image != null
                                    ? {uri: config.img_url + item.image}
                                    : localimag.userplaceholder
                                }
                                style={{
                                  height: (mobileW * 15) / 100,
                                  width: (mobileW * 15) / 100,
                                  borderRadius: (mobileW * 10) / 100,
                                }}
                              />
                              <View style={{flexDirection: 'row'}}>
                                <Text style={styles.Nametxt}>{item.name}</Text>
                                <View
                                  style={{
                                    width: (mobileW * 6) / 100,
                                    alignSelf: 'center',
                                  }}>
                                  <Image
                                    source={{
                                      uri:
                                        config.img_url + item.nationality_image,
                                    }}
                                    style={{
                                      height: (mobileW * 3) / 100,
                                      width: (mobileW * 3) / 100,
                                      marginTop: (mobileW * 2.5) / 100,
                                      alignSelf: 'center',
                                    }}
                                  />
                                </View>
                              </View>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.theme_color,
                                }}>
                                {item.position_name}
                              </Text>
                              <Image
                                source={{
                                  uri: config.img_url + item.club_logo,
                                }}
                                style={{
                                  height: (mobileW * 6) / 100,
                                  width: (mobileW * 6) / 100,
                                  marginTop: (mobileW * 1.5) / 100,
                                  alignSelf: 'center',
                                }}
                              />
                            </View>
                          </TouchableOpacity>
                        </View>
                      )}
                    />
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
                        {Lang_chg.norecommended[config.language]}
                      </Text>
                    </View>
                  )}
                </View>
                {/* -----------------recomended recruiters --------------------- */}
                <View
                  style={[
                    styles.justifyContentStyle,
                    {marginTop: (mobileH * 3) / 100},
                  ]}>
                  <Text style={styles.Labeltxt}>
                    {Lang_chg.recomendedRecuriters[config.language]}
                  </Text>
                  {this.state.recruiter_arr != 'NA' && (
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('TeamRecruiters')
                      }>
                      <Text style={styles.ViewAlltxt}>
                        {Lang_chg.ViewAll[config.language]}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                <View style={{marginTop: (mobileH * 2) / 100}}>
                  {this.state.recruiter_arr != 'NA' ? (
                    <FlatList
                      data={this.state.recruiter_arr}
                      horizontal={true}
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{}}
                      renderItem={({item, index}) => (
                        <View
                          style={{
                            width: (mobileW * 45) / 100,
                            alignSelf: 'center',
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.RecruiterView}>
                            <View style={styles.RecruiterView1}>
                              <Image
                                source={
                                  item.image != null
                                    ? {uri: config.img_url + item.image}
                                    : localimag.userplaceholder
                                }
                                style={{
                                  height: (mobileW * 15) / 100,
                                  width: (mobileW * 15) / 100,
                                  borderRadius: (mobileW * 10) / 100,
                                }}
                              />
                              <Text style={styles.Nametxt}>{item.name}</Text>
                              <Text style={styles.Emailtxt}>{item.email}</Text>
                              <Text
                                style={[
                                  styles.Emailtxt,
                                  {marginTop: (mobileH * 0.5) / 100},
                                ]}>
                                +{item.phone_code} {item.mobile}
                              </Text>
                              {/* ----------button---------- */}
                              <TouchableOpacity
                                activeOpacity={0.7}
                                onPress={() => this.checkfreindstatus(item)}
                                style={{marginTop: (mobileH * 1.2) / 100}}>
                                <LinearGradient
                                  style={styles.LinearButton}
                                  start={{x: 1, y: 0}}
                                  end={{x: 1, y: 1}}
                                  colors={[
                                    Colors.ButtonGreen,
                                    Colors.ButtonYellow,
                                  ]}>
                                  <Text style={styles.Buttontxt}>
                                    {Lang_chg.SendMessage[config.language]}
                                  </Text>
                                </LinearGradient>
                              </TouchableOpacity>
                            </View>
                          </TouchableOpacity>
                        </View>
                      )}
                    />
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
                        {Lang_chg.norecommendrecruiter[config.language]}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </ScrollView>
          )}
        </SafeAreaView>
        {/* ============================Footer ====================== */}
        <FooterTeam
          activepage="TeamHome"
          usertype={1}
          footerpage={[
            {
              fname: 'Home',
              name: 'TeamHome',
              image: localimag.homeinactive_icon,
              activeimage: localimag.homeactive_icon,
            },
            {
              fname: 'Players',
              name: 'T_Players',
              image: localimag.profileinactive_icon,
              activeimage: localimag.profileactive_icon,
            },
            {
              fname: 'Recruiters',
              name: 'TeamRecruiters',
              image: localimag.Recruitersinactive_icon,
              activeimage: localimag.Recruitersactive_icon,
            },
            {
              fname: 'Clubs',
              name: 'T_clubs',
              image: localimag.clubinactive_icon,
              activeimage: localimag.clubactive_icon,
            },
            {
              fname: 'Proposal',
              name: 'T_proposals',
              image: localimag.proposalinactive_icon,
              activeimage: localimag.propasolactive_icon,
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
export default TeamHome;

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
    backgroundColor: 'red',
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
    marginRight: (mobileW * 2) / 100,
    fontSize: (mobileW * 4.2) / 100,
    fontFamily: Font.FontBold,
    color: Colors.black_color,
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 2.5) / 100,
    backgroundColor: 'red',
  },
  justifyContentStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    alignItems: 'center',
    width: (mobileW * 90) / 100,
  },

  ViewAlltxt: {
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: Colors.whiteColor,
    width: (mobileW * 41) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: 'center',
    alignSelf: 'center',
    paddingVertical: (mobileH * 2) / 100,
    //marginRight: mobileW * 1 / 100,
    marginBottom: (mobileW * 2) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: 'center',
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
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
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
    alignItems: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileH * 3) / 100,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.4) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 1) / 100,
  },
  realestateBox: {
    width: (mobileW * 92) / 100,
    paddingBottom: (mobileW * 3) / 100,
    alignSelf: 'center',
    borderRadius: (mobileW * 3) / 100,
    marginTop: (mobileW * 2) / 100,
    backgroundColor: Colors.white_color,
    alignItems: 'center',
    shadowColor: '#000000',
    marginBottom: (mobileW * 2) / 100,
    shadowOffset: {width: 0, height: 3},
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
    flexDirection: 'row',
    width: (mobileW * 29) / 100,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: (mobileW * 3) / 100,
  },
});
