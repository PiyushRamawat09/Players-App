import React, { Component } from 'react';
import {
  Text,
  RefreshControl,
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
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Footer from '../Provider/Footer';
import LinearGradient from 'react-native-linear-gradient';
import { pushnotification } from '../Provider/Pushnotificationredirection';
import OneSignal from 'react-native-onesignal';
import Carousel from 'react-native-banner-carousel';

class PlayerHome extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      club_arr: '',
      news_arr: '',
      recruiter_arr: '',
      proposal_arr: '',
      user_id: '',
      user_name: '',
      user_img: '',
      email: '',
      nationality_image: '',
      refresh: false,

      banner_arr: 'NA',
    };

    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  componentDidMount() {
    pushnotification.redirectfun(this.props);
    consolepro.consolelog('iam create password');

    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );

    this.setProfile(0);

    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        this.setProfile(1);
      },
    );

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
        this.props.navigation.navigate('ZegoVideoCall', {
          // other_user_id: datajson.other_user_id,
          // proposal_id: datajson.proposal_id,
          // room_id: datajson.room_id,
          // status: 'income',
          // token: datajson.token,
          // video_call_id: datajson.action_id,

          userId: result.user_id,
          callID: datajson.unique_id,
          OtherUserId: datajson.other_user_id,
          proposal_id: datajson.proposal_id,
          status: 'income',
          video_call_id: "",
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

  _onRefresh = async () => {
    consolepro.consolelog('_onRefresh', '_onRefresh');
    this.setState({ refresh: true });
    setTimeout(() => {
      this.getplayerHome(1);
    }, 500);
  };

  setProfile = async page => {
    let user_arr = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_arr', user_arr);
    if (user_arr != null) {
      this.setState({
        user_id: user_arr.user_id,
        user_name: user_arr.name,
        user_img: user_arr.image,
        email: user_arr.email,
        nationality_image: user_arr.nationality_image,
      });
    }
    setTimeout(() => {
      this.getplayerHome(page);
    }, 300);
  };

  getplayerHome = async page => {
    let url =
      config.baseURL + 'get_player_home.php?user_id=' + this.state.user_id;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({ refresh: false });
          if (obj.notification_count > 0) {
            global.notification_count_1 = obj.notification_count;
          }
          var data = obj.club_arr;
          if (data != 'NA') {
            this.setState({ club_arr: data, club_arr1: data });
          } else {
            this.setState({ club_arr: 'NA', club_arr1: 'NA' });
          }
          var data = obj.recruiter_arr;
          if (data != 'NA') {
            this.setState({ recruiter_arr: data, recruiter_arr1: data });
          } else {
            this.setState({ recruiter_arr: 'NA', recruiter_arr1: 'NA' });
          }
          var data = obj.news_arr;
          if (data != 'NA') {
            this.setState({ news_arr: data, news_arr1: data });
          } else {
            this.setState({ news_arr: 'NA', news_arr1: 'NA' });
          }
          var data = obj.recent_proposal_arr;
          if (data != 'NA') {
            this.setState({ proposal_arr: data, proposal_arr1: data });
          } else {
            this.setState({ proposal_arr: 'NA', proposal_arr1: 'NA' });
          }
          var data = obj.banner_arr;
          if (data != 'NA') {
            this.setState({ banner_arr: data });
          } else {
            this.setState({ banner_arr: 'NA' });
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

  checkfreindstatus = async item => {
    this.props.navigation.navigate('Chat', {
      chatdata: {
        other_user_id: item.user_id,
        other_user_name: item.name,
        image: config.img_url + item.image,
        // blockstatus: item.blockstatus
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

          <LinearGradient
            colors={[Colors.ButtonYellow, '#3C9318']}
            start={{ x: 0, y: 1.1 }}
            end={{ x: 0, y: 0 }}
            style={{
              backgroundColor: Colors.theme_color,
              paddingVertical: (mobileH * 2) / 100,
              width: mobileW,
              paddingBottom: (mobileH * 2.5) / 100,
            }}>
            <Image
              source={localimag.logotransparent}
              resizeMode={'contain'}
              style={{
                width: (mobileW * 20) / 100,
                height: (mobileW * 10) / 100,
              }}></Image>

            <View
              style={{
                flexDirection: 'row',
                width: (mobileW * 92) / 100,
                alignSelf: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: (mobileW * 71) / 100,
                  marginTop: (mobileH * 1.5) / 100,
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <Image
                    style={{
                      width: (mobileW * 7.5) / 100,
                      height: (mobileW * 3) / 100,
                    }}
                    source={{
                      uri: config.img_url + this.state.nationality_image,
                    }}></Image>
                  <Text style={styles.HeaderText}>{this.state.user_name}</Text>
                </View>
                <Text style={styles.HeaderText1}>{this.state.email}</Text>
              </View>
              {/* -----------Notification----------- */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  width: (mobileW * 20) / 100,
                  alignItems: 'center',
                }}>
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate('NotificationPlayer')
                  }
                  activeOpacity={0.7}>
                  {global.notification_count_1 > 0 ? (
                    <Image
                      style={{
                        width: (mobileW * 6) / 100,
                        height: (mobileH * 6) / 100,
                      }}
                      resizeMode="contain"
                      source={localimag.notification_icon}></Image>
                  ) : (
                    <Image
                      style={{
                        width: (mobileW * 6) / 100,
                        height: (mobileH * 6) / 100,
                      }}
                      resizeMode="contain"
                      source={localimag.bell_white}></Image>
                  )}
                </TouchableOpacity>
                {/* -----------Filter----------- */}
                <TouchableOpacity activeOpacity={0.7}>
                  <Image
                    style={styles.HeaderImages1}
                    source={{
                      uri: config.img_url + this.state.user_img,
                    }}></Image>
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>

          <View
            style={{
              alignItems: 'center',
              borderTopRightRadius: (mobileW * 4) / 100,
              borderTopLeftRadius: (mobileW * 4) / 100,
              backgroundColor: Colors.whiteColor,
            }}>
            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                width: mobileW,
                paddingBottom: (mobileH * 45) / 100,
              }}
              keyboardShouldPersistTaps="handled"
              refreshControl={
                <RefreshControl
                  refreshing={this.state.refresh}
                  onRefresh={this._onRefresh}
                  tintColor={Colors.theme_color}
                  colors={[Colors.theme_color]}
                />
              }>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  marginTop: (mobileH * 4) / 100,
                }}>
                <View style={[styles.justifyContentStyle, {}]}>
                  <Text style={styles.Labeltxt}>
                    {Lang_chg.Clubs[config.language]}
                  </Text>
                  <TouchableOpacity
                    onPress={() => this.props.navigation.navigate('Club')}>
                    <Text style={styles.ViewAlltxt}>
                      {Lang_chg.ViewAll[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={{ marginTop: (mobileH * 2) / 100 }}>
                  {this.state.club_arr != 'NA' ? (
                    <FlatList
                      data={this.state.club_arr}
                      horizontal={true}
                      showsHorizontalScrollIndicator={false}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{}}
                      renderItem={({ item, index }) => (
                        <TouchableOpacity
                          // onPress={()=>this.props.navigation.navigate('ClubDetail')}
                          onPress={() =>
                            this.props.navigation.navigate('ClubDetail', {
                              club_id: item.club_id,
                            })
                          }
                          activeOpacity={0.8}
                          style={{
                            backgroundColor: item.get_color[0],
                            height: (mobileH * 17) / 100,
                            width: (mobileW * 29) / 100,
                            borderRadius: (mobileW * 3.5) / 100,
                            alignSelf: 'center',
                            shadowColor: '#000',
                            shadowOffset: {
                              width: 0,
                              height: 1,
                            },
                            justifyContent: 'center',
                            alignItems: 'center',
                            shadowOpacity: 0.2,
                            shadowRadius: 1.41,
                            elevation: 3,
                            marginHorizontal: (mobileW * 1.2) / 100,
                            paddingBottom: (mobileH * 1.5) / 100,
                          }}>
                          <Image
                            source={
                              item.image != null
                                ? { uri: config.img_url + item.image }
                                : localimag.userplaceholder
                            }
                            resizeMode="contain"
                            style={{
                              height: (mobileW * 15) / 100,
                              width: (mobileW * 15) / 100,
                            }}></Image>
                          <Text
                            numberOfLines={2}
                            style={{
                              color: item.get_color[1],
                              alignSelf: 'center',
                              textAlign: 'center',
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3) / 100,
                              marginTop: (mobileH * 1) / 100,
                              // bottom:mobileH*1/100,
                              // position:'absolute',
                              width: (mobileW * 25) / 100,
                            }}>
                            {item.name}
                          </Text>
                        </TouchableOpacity>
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
                        {Lang_chg.empthyclub[config.language]}
                      </Text>
                    </View>
                  )}
                </View>
                {/* banner start */}
                <View style={{ width: mobileW }}>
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
                      pageIndicatorStyle={{ backgroundColor: '#c3c3c3' }}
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
                              source={{ uri: config.img_url3 + item.image }}
                            //source={item.banner_image }
                            ></Image>
                          </TouchableOpacity>
                        );
                      })}
                    </Carousel>
                  )}
                </View>
                {/* banner end */}

                {/* -------------------------------------- */}
                <View
                  style={[
                    styles.justifyContentStyle,
                    { marginTop: (mobileH * 3) / 100 },
                  ]}>
                  <Text style={styles.Labeltxt}>
                    {Lang_chg.Recruiters[config.language]}
                  </Text>
                  {this.state.recruiter_arr != 'NA' && (
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('Recruiters')
                      }>
                      <Text style={styles.ViewAlltxt}>
                        {Lang_chg.ViewAll[config.language]}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                <View style={{ marginTop: (mobileH * 2) / 100 }}>
                  {this.state.recruiter_arr != 'NA' ? (
                    <FlatList
                      data={this.state.recruiter_arr}
                      horizontal={true}
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{}}
                      renderItem={({ item, index }) => (
                        <TouchableOpacity
                          activeOpacity={0.8}
                          style={styles.RecruiterView}>
                          <View style={styles.RecruiterView1}>
                            <Image
                              source={
                                item.image != null
                                  ? { uri: config.img_url + item.image }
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
                                { marginTop: (mobileH * 0.5) / 100 },
                              ]}>
                              {item.mobile}
                            </Text>
                            {/* ----------button---------- */}
                            <TouchableOpacity
                              activeOpacity={0.7}
                              // onPress={() => { this.props.navigation.navigate('SendMessage') }}
                              onPress={() => {
                                this.checkfreindstatus(item);
                              }}
                              style={{ marginTop: (mobileH * 1.2) / 100 }}>
                              <LinearGradient
                                style={styles.LinearButton}
                                start={{ x: 1, y: 0 }}
                                end={{ x: 1, y: 1 }}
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
                        {Lang_chg.empthyrecruiter[config.language]}
                      </Text>
                    </View>
                  )}
                </View>

                {/* -------------------------------------- */}
                <View
                  style={[
                    styles.justifyContentStyle,
                    { marginTop: (mobileH * 3) / 100 },
                  ]}>
                  <Text style={styles.Labeltxt}>
                    {Lang_chg.RecentProposal[config.language]}
                  </Text>
                  {this.state.proposal_arr != 'NA' && (
                    <TouchableOpacity
                      onPress={() =>
                        this.props.navigation.navigate('Proposals')
                      }>
                      <Text style={styles.ViewAlltxt}>
                        {Lang_chg.ViewAll[config.language]}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                {this.state.proposal_arr != 'NA' ? (
                  <FlatList
                    data={this.state.proposal_arr}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                      marginTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileH * 10) / 100,
                    }}
                    renderItem={({ item, index }) => (
                      <TouchableOpacity
                        style={{}}
                        onPress={() => {
                          this.state.user_id == item.other_user_id
                            ? this.props.navigation.navigate('Proposal_By_Me', {
                              proposal_id: item.proposal_id,
                              club_id: item.other_user_id,
                              project_id: item.project_id,
                            })
                            : item.other_user_type == 2
                              ? this.props.navigation.navigate(
                                'ProposalBy_TeamClub',
                                {
                                  proposal_id: item.proposal_id,
                                  club_id: item.other_user_id,
                                  project_id: item.project_id,
                                },
                              )
                              : this.props.navigation.navigate(
                                'ProposalDetails',
                                {
                                  proposal_id: 0,
                                  project_id: item.project_id,
                                  proposal_type: 2,
                                },
                              );
                        }}>
                        <LinearGradient
                          style={styles.ProposalView}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          colors={['#E0ECD1', '#ffffff']}>
                          <View
                            style={{
                              flexDirection: 'row',
                              width: (mobileW * 85) / 100,
                              alignSelf: 'center',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                width: (mobileW * 65) / 100,
                                marginTop: (mobileH * 1.5) / 100,
                                // backgroundColor:Colors.redColor
                              }}>
                              <View style={{ width: (mobileW * 10) / 100 }}>
                                <Image
                                  style={{
                                    width: (mobileW * 9) / 100,
                                    height: (mobileW * 9) / 100,
                                  }}
                                  resizeMode="contain"
                                  source={{
                                    uri: config.img_url + item.other_user_image,
                                  }}></Image>
                              </View>
                              <View>
                                <Text style={styles.Nametxt}>
                                  {item.other_user_name}
                                </Text>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.9) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.Greentxt,
                                  }}>
                                  {item.position_name}
                                </Text>
                              </View>
                            </View>

                            {/* -----------country flag and and name----------- */}
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}>
                              <View>
                                <Image
                                  style={{
                                    height: (mobileW * 5) / 100,
                                    width: (mobileW * 5) / 100,
                                  }}
                                  resizeMode="contain"
                                  source={{
                                    uri:
                                      config.img_url + item.nationality_image,
                                  }}></Image>
                              </View>
                              <Text
                                style={{
                                  marginLeft: (mobileW * 0.5) / 100,
                                  fontSize: (mobileW * 2.7) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                }}>
                                {item.nationality_name}
                              </Text>
                            </View>
                          </View>
                          {/* ----------------------- */}
                          <View
                            style={{
                              width: (mobileW * 85) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              numberOfLines={2}
                              style={{
                                fontSize: (mobileW * 2.8) / 100,
                                fontFamily: Font.FontRegular,
                                color: Colors.Grey1,
                                marginTop: (mobileW * 2) / 100,
                              }}>
                              {item.note}
                            </Text>
                          </View>
                          {/* ----------button---------- */}
                          {this.state.user_id == item.other_user_id ? (
                            <View>
                              {item.proposal_status > 1 &&
                                item.proposal_status != 9 &&
                                item.proposal_status != 7 && (
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      marginTop: (mobileH * 1.2) / 100,
                                      alignSelf: 'center',
                                      width: (mobileW * 85) / 100,
                                    }}>
                                    <View
                                      style={{
                                        width: (mobileW * 2) / 100,
                                        height: (mobileW * 2) / 100,
                                        alignSelf: 'center',
                                        backgroundColor: Colors.Red1,
                                        borderRadius: (mobileW * 5) / 100,
                                      }}></View>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 2.8) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Red1,
                                        marginLeft: (mobileW * 1) / 100,
                                      }}>
                                      {
                                        'You have received a response from the teamClub'
                                      }
                                    </Text>

                                    <TouchableOpacity
                                      onPress={() =>
                                        this.props.navigation.navigate(
                                          'ProposalBy_TeamClub',
                                          {
                                            proposal_id: item.proposal_id,
                                            club_id: item.club_id,
                                            project_id: item.project_id,
                                          },
                                        )
                                      }
                                      activeOpacity={0.7}>
                                      <LinearGradient
                                        style={{
                                          marginLeft: (mobileW * 3) / 100,
                                          paddingHorizontal:
                                            (mobileW * 2.8) / 100,
                                          paddingVertical:
                                            (mobileH * 0.5) / 100,
                                          alignSelf: 'center',
                                          justifyContent: 'center',
                                          alignItems: 'center',
                                          borderRadius: (mobileW * 8) / 100,
                                        }}
                                        start={{ x: 1, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        colors={[
                                          Colors.ButtonGreen,
                                          Colors.ButtonYellow,
                                        ]}>
                                        <Text style={styles.Buttontxt}>
                                          {'View'}
                                        </Text>
                                      </LinearGradient>
                                    </TouchableOpacity>
                                  </View>
                                )}
                              {/* ==============id 1 */}
                              {item.proposal_status == 0 && (
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginTop: (mobileH * 1.2) / 100,
                                    alignSelf: 'center',
                                    width: (mobileW * 85) / 100,
                                  }}>
                                  <TouchableOpacity
                                    activeOpacity={0.7}
                                    onPress={() =>
                                      this.props.navigation.navigate(
                                        'PlayerOpenToNegotiate',
                                        { proposal_arr: item },
                                      )
                                    }>
                                    <LinearGradient
                                      style={styles.LinearButton}
                                      start={{ x: 1, y: 0 }}
                                      end={{ x: 1, y: 1 }}
                                      colors={[
                                        Colors.ButtonGreen,
                                        Colors.ButtonYellow,
                                      ]}>
                                      <Text style={styles.Buttontxt}>
                                        {
                                          Lang_chg.OpenToNigotiate[
                                          config.language
                                          ]
                                        }
                                      </Text>
                                    </LinearGradient>
                                  </TouchableOpacity>
                                  <TouchableOpacity
                                    onPress={() =>
                                      this.props.navigation.navigate(
                                        'ProposalRejectByPlayer',
                                        {
                                          proposal_id: item.proposal_id,
                                          club_id: item.club_id,
                                        },
                                      )
                                    }
                                    activeOpacity={1}
                                    style={styles.RejectBox}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 2.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.Red1,
                                      }}>
                                      {Lang_chg.Reject[config.language]}
                                    </Text>
                                  </TouchableOpacity>
                                </View>
                              )}

                              {/* ==============id 2 */}
                              {item.proposal_status == 9 && (
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginTop: (mobileH * 1.2) / 100,
                                    alignSelf: 'center',
                                    width: (mobileW * 85) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 2) / 100,
                                      height: (mobileW * 2) / 100,
                                      alignSelf: 'center',
                                      backgroundColor: Colors.Greentxt1,
                                      borderRadius: (mobileW * 5) / 100,
                                    }}></View>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.6) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.Greentxt1,
                                      marginLeft: (mobileW * 1) / 100,
                                    }}>
                                    {'Completed'}
                                  </Text>
                                </View>
                              )}
                              {item.proposal_status == 7 && (
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginTop: (mobileH * 1.2) / 100,
                                    alignSelf: 'center',
                                    width: (mobileW * 85) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 2) / 100,
                                      height: (mobileW * 2) / 100,
                                      alignSelf: 'center',
                                      backgroundColor: Colors.redColor,
                                      borderRadius: (mobileW * 5) / 100,
                                    }}></View>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.6) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.redColor,
                                      marginLeft: (mobileW * 1) / 100,
                                    }}>
                                    {Lang_chg.Rejected_txt[config.language]}
                                  </Text>
                                </View>
                              )}
                            </View>
                          ) : (
                            <View>
                              {item.proposal_status >= 2 &&
                                item.proposal_status != 7 &&
                                item.proposal_status != 9 && (
                                  // {item.proposal_status >3 &&
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      marginTop: (mobileH * 1.2) / 100,
                                      alignSelf: 'center',
                                      width: (mobileW * 85) / 100,
                                      justifyContent: 'space-between',
                                    }}>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'flex-start',
                                        alignSelf: 'center',
                                        width: '85%',
                                      }}>
                                      <>
                                        <View
                                          style={{
                                            width: (mobileW * 2) / 100,
                                            height: (mobileW * 2) / 100,
                                            alignSelf: 'center',
                                            backgroundColor: Colors.Red1,
                                            borderRadius: (mobileW * 5) / 100,
                                          }}></View>
                                        <Text
                                          style={{
                                            fontSize: (mobileW * 2.8) / 100,
                                            fontFamily: Font.FontSemiBold,
                                            color: Colors.Red1,
                                            marginLeft: (mobileW * 1) / 100,
                                          }}>
                                          {
                                            'You have received a response from the teamClub'
                                          }
                                        </Text>
                                      </>
                                    </View>

                                    <TouchableOpacity
                                      //  onPress={() => this.props.navigation.navigate('Proposal_By_Me',{'proposal_id':item.proposal_id,'club_id':item.club_id})}
                                      onPress={() =>
                                        this.props.navigation.navigate(
                                          'Proposal_By_Me',
                                          {
                                            proposal_id: item.proposal_id,
                                            club_id: item.club_id,
                                            project_id: item.project_id,
                                          },
                                        )
                                      }
                                      activeOpacity={0.7}
                                      styel={{
                                        width: '15%',
                                        backgroundColor: 'red',
                                      }}>
                                      <LinearGradient
                                        style={{
                                          // marginLeft: mobileW * 3/ 100 ,
                                          paddingHorizontal:
                                            (mobileW * 2.8) / 100,
                                          paddingVertical:
                                            (mobileH * 0.5) / 100,
                                          alignSelf: 'center',
                                          justifyContent: 'center',

                                          alignItems: 'center',
                                          borderRadius: (mobileW * 8) / 100,
                                        }}
                                        start={{ x: 1, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        colors={[
                                          Colors.ButtonGreen,
                                          Colors.ButtonYellow,
                                        ]}>
                                        <Text style={styles.Buttontxt}>
                                          {'View'}
                                        </Text>
                                      </LinearGradient>
                                    </TouchableOpacity>
                                  </View>
                                )}

                              {item.proposal_status == 0 && (
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginTop: (mobileH * 1.2) / 100,
                                    alignSelf: 'center',
                                    width: (mobileW * 85) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 2) / 100,
                                      height: (mobileW * 2) / 100,
                                      alignSelf: 'center',
                                      backgroundColor: Colors.redColor,
                                      borderRadius: (mobileW * 5) / 100,
                                    }}></View>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.6) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.redColor,
                                      marginLeft: (mobileW * 1) / 100,
                                    }}>
                                    {'Pending'}
                                  </Text>
                                </View>
                              )}
                              {/* ==============id 2 */}
                              {item.proposal_status == 9 && (
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginTop: (mobileH * 1.2) / 100,
                                    alignSelf: 'center',
                                    width: (mobileW * 85) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 2) / 100,
                                      height: (mobileW * 2) / 100,
                                      alignSelf: 'center',
                                      backgroundColor: Colors.Greentxt1,
                                      borderRadius: (mobileW * 5) / 100,
                                    }}></View>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.6) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.Greentxt1,
                                      marginLeft: (mobileW * 1) / 100,
                                    }}>
                                    {'Completed'}
                                  </Text>
                                </View>
                              )}
                              {item.proposal_status == 7 && (
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginTop: (mobileH * 1.2) / 100,
                                    alignSelf: 'center',
                                    width: (mobileW * 85) / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 2) / 100,
                                      height: (mobileW * 2) / 100,
                                      alignSelf: 'center',
                                      backgroundColor: Colors.redColor,
                                      borderRadius: (mobileW * 5) / 100,
                                    }}></View>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.6) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.redColor,
                                      marginLeft: (mobileW * 1) / 100,
                                    }}>
                                    {'Rejected'}
                                  </Text>
                                </View>
                              )}
                            </View>
                          )}
                        </LinearGradient>
                      </TouchableOpacity>
                    )}
                  />
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      alignItems: 'center',
                      marginTop: (mobileH * 1) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 4) / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontMedium,
                      }}>
                      {Lang_chg.emptypraposal[config.language]}
                    </Text>
                  </View>
                )}

                {/* --------------------------------------- */}
                <View
                  style={[
                    styles.justifyContentStyle,
                    { marginTop: (mobileH * 3) / 100 },
                  ]}>
                  <Text style={styles.Labeltxt}>
                    {Lang_chg.NewsVideos[config.language]}
                  </Text>
                </View>
                {/* <View style={styles.realestateBox}>
                                    <Image source={localimag.StepHeaderImage}
                                        style={styles.realestateImage}>
                                    </Image>
                                    <View style={{
                                        alignSelf: 'center',
                                        width: mobileW * 85 / 100,
                                    }}>
                                        <Text style={styles.KoloMuanitxt}>{Lang_chg.KoloMuaniText[config.language]}</Text>
                                        <Text style={styles.KoloMuanitxt1}>{Lang_chg.TheFranceForwordText[config.language]}</Text>
                                    </View>
                                    <View style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignSelf: 'center',
                                        alignItems: 'center',
                                        width: mobileW * 85 / 100,
                                        marginTop: mobileH * 0.8 / 100
                                    }}>
                                        <View style={{
                                            flexDirection: 'row',
                                            alignSelf: 'center',
                                            alignItems: 'center'
                                        }}>
                                            <Image source={localimag.AddPhotoPlusIcon}
                                                style={{
                                                    height: mobileW * 4.5 / 100,
                                                    width: mobileW * 4.5 / 100,
                                                }}>
                                            </Image>
                                            <Text style={styles.Bayerntxt}>{'Bayern Munich'}</Text>
                                        </View>
                                        <Text style={[styles.Emailtxt, { fontSize: mobileW * 2.6 / 100 }]}>{'10 HOURS AGO]'}</Text>
                                    </View>
                                </View> */}
                {/* --------------------------------------- */}
                {/* <View style={styles.realestateBox}>
                                    <Image source={localimag.groundImg}
                                        style={styles.realestateImage}>
                                    </Image>
                                    <View style={{
                                        alignSelf: 'center',
                                        width: mobileW * 85 / 100,
                                    }}>
                                        <Text style={styles.KoloMuanitxt}>{Lang_chg.KoloMuaniText[config.language]}</Text>
                                        <Text style={styles.KoloMuanitxt1}>{Lang_chg.TheFranceForwordText[config.language]}</Text>
                                    </View>
                                    <View style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignSelf: 'center',
                                        alignItems: 'center',
                                        width: mobileW * 85 / 100,
                                        marginTop: mobileH * 0.8 / 100
                                    }}>
                                        <View style={{
                                            flexDirection: 'row',
                                            alignSelf: 'center',
                                            alignItems: 'center'
                                        }}>
                                            <Image source={localimag.AddPhotoPlusIcon}
                                                style={{
                                                    height: mobileW * 4.5 / 100,
                                                    width: mobileW * 4.5 / 100,
                                                }}>
                                            </Image>
                                            <Text style={styles.Bayerntxt}>{'Bayern Munich'}</Text>
                                        </View>
                                        <Text style={[styles.Emailtxt, { fontSize: mobileW * 2.6 / 100 }]}>{'10 HOURS AGO]'}</Text>
                                    </View>
                                </View> */}
                {/* flatlist news and video */}
                {this.state.news_arr != 'NA' ? (
                  <FlatList
                    data={this.state.news_arr}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                      marginTop: (mobileW * 2) / 100,
                      paddingBottom: (mobileH * 10) / 100,
                    }}
                    renderItem={({ item, index }) => (
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => {
                          item.type == 0
                            ? this.props.navigation.navigate('ViewImage', {
                              // image: item.image_thum,
                              image: item?.photo_video,
                            })
                            : this.props.navigation.navigate('Video_play', {
                              thumbnail_img: item.image_thum,
                              video: item.photo_video,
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
                              ? { uri: config.img_url + item.photo_video }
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
                          <View
                            style={{
                              flexDirection: 'row',
                              width: (mobileW * 85) / 100,
                              justifyContent: 'space-between',
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                marginBottom: (mobileW * 1) / 100,
                              }}>
                              <View style={{ width: (mobileW * 6) / 100 }}>
                                <Image
                                  style={{
                                    height: (mobileW * 4.2) / 100,
                                    width: (mobileW * 4.2) / 100,
                                    marginTop: (mobileW * 2) / 100,
                                    borderRadius: (mobileW * 30) / 100,
                                  }}
                                  source={{
                                    uri: config.img_url + item.image,
                                  }}></Image>
                              </View>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontBold,
                                  fontSize: (mobileW * 3.2) / 100,
                                  paddingVertical: (mobileW * 2) / 100,
                                }}>
                                {item.name}
                              </Text>
                            </View>
                            <View>
                              <Text
                                style={{
                                  color: Colors.Grey1,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 2.5) / 100,
                                  paddingVertical: (mobileW * 2) / 100,
                                }}>
                                {item.createtime}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </TouchableOpacity>
                    )}></FlatList>
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      alignItems: 'center',
                      marginTop: (mobileH * 1) / 100,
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
              </View>
            </KeyboardAwareScrollView>
          </View>
        </SafeAreaView>
        {/* ============================Footer ====================== */}

        <Footer
          activepage="PlayerHome"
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
export default PlayerHome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ButtonYellow,
  },
  HeaderImages: {
    width: (mobileW * 7.5) / 100,
    height: (mobileW * 7.5) / 100,
  },
  HeaderImages1: {
    width: (mobileW * 10) / 100,
    height: (mobileW * 10) / 100,
    borderRadius: (mobileW * 5) / 100,
    backgroundColor: 'white',
    borderWidth: (mobileW * 0.4) / 100,
    borderColor: Colors.whiteColor,
  },
  HeaderText: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 4.2) / 100,
    fontFamily: Font.FontBold,
    color: Colors.black_color,
    marginRight: (mobileW * 2) / 100,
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
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: Colors.whiteColor,
    width: (mobileW * 42) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginBottom: (mobileW * 2) / 100,
    marginLeft: (mobileW * 1) / 100,
    marginTop: (mobileH * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: 'center',
  },
  Nametxt: {
    fontSize: (mobileW * 3.6) / 100,
    fontFamily: Font.FontBold,
    color: Colors.black_color,
    //marginTop: mobileH * 0.9 / 100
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
    borderWidth: 1,
    borderColor: Colors.lightGreen1,
    backgroundColor: Colors.whiteColor,
    alignItems: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileH * 3) / 100,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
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
