import React, {Component} from 'react';
import {
  Text,
  Platform,
  Linking,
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
import LinearGradient from 'react-native-linear-gradient';
import MapView, {
  Callout,
  Marker,
  Circle,
  PROVIDER_GOOGLE,
} from 'react-native-maps';

class ClubDetail extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 0,
      markAsOpenProfileModal: false,
      headerList: [
        {id: 0, name: Lang_chg.Profile[config.language], status: true},
        // { id: 1, name: Lang_chg.openProfile[config.language], status: false },
        {id: 2, name: Lang_chg.job[config.language], status: false},
        {id: 3, name: Lang_chg.newsvideo[config.language], status: false},
      ],

      club_id: this.props.route.params.club_id,
      club_profile_arr: 'NA',
      open_profile: 'NA',
      jobs_arr: 'NA',
      news_video: 'NA',

      club_name: '',
      club_image: '',
      founded_years: '',
      club_color: '',
      stadium_image: '',
      stadium_capacity: '',
      stadium_name: '',
      opened_year: '',
      stadium_location: '',
      stadium_loc_latitude: '',
      stadium_loc_longitude: '',
      latdelta: '0.0922',
      longdelta: '0.0421',
      website: '',
      twitter_link: '',
      facebook_link: '',
      insta_link: '',
      email: '',
      mobile: '',
      address: '',
      save_status: '',
      subscription_status: 0,
      user_id: '',
      free_version: '', // "0=ended,1=active",
      loading_status: 0,
      reportModal: false,
    };
  }

  componentDidMount() {
    consolepro.consolelog('i am in club details page');
    this.getclubDetails(0);
  }
  // ===========FOR MAP==========
  getCoordinates = region => {
    consolepro.consolelog('latitude123', this.state.stadium_loc_latitude);
    consolepro.consolelog('longitude123', this.state.stadium_loc_longitude);
    return {
      latitude: parseFloat(this.state.stadium_loc_latitude),
      longitude: parseFloat(this.state.stadium_loc_longitude),
      latitudeDelta: parseFloat(this.state.latdelta),
      longitudeDelta: parseFloat(this.state.longdelta),
    };
  };
  openDialScreen = async mobile => {
    consolepro.consolelog('mobile number', mobile);
    if (mobile != '') {
      let number = '';
      if (Platform.OS === 'android') {
        number = 'tel:' + mobile;
      } else {
        consolepro.consolelog('this.state.book_ambulance_by_call_no', mobile);
        // number = 'telprompt:'+this.state.book_ambulance_by_call_no;
        number = 'tel:' + mobile;
      }

      await Linking.openURL(number);
    }
  };
  getclubDetails = async page => {
    let result = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('result', result);
    if (result != null) {
      this.setState({
        user_id: result.user_id,
        subscription_status: result.subscription_status,
        free_version: result.free_version,
      });
      let url =
        config.baseURL +
        'recruiter_team_club_profile.php?user_id=' +
        result.user_id +
        '&club_id=' +
        this.state.club_id;
      consolepro.consolelog('url', url);
      apifuntion
        .getApi(url, page)
        .then(obj => {
          consolepro.consolelog(obj);
          if (obj.success == 'true') {
            consolepro.consolelog('obj', obj);
            this.setState({save_status: obj.save_status, loading_status: 1});
            consolepro.consolelog('club_name', obj.club_profile_arr.club_name);
            consolepro.consolelog('club_image', obj.club_profile_arr.image);
            consolepro.consolelog(
              'founded_years',
              obj.club_profile_arr.founded_years,
            );
            if (obj.club_profile_arr != 'NA') {
              this.setState({profile_arr: obj.club_profile_arr});
              this.setState({
                club_name: obj.club_profile_arr.club_name,
                club_image: obj.club_profile_arr.image,
                founded_years: obj.club_profile_arr.founded_years,
                club_color: obj.club_profile_arr.club_color,
                stadium_image: obj.club_profile_arr.stadium_image,
                stadium_capacity: obj.club_profile_arr.stadium_capacity,
                stadium_name: obj.club_profile_arr.stadium_name,
                opened_year: obj.club_profile_arr.opened_year,
                stadium_location: obj.club_profile_arr.stadium_location,
                stadium_loc_latitude: obj.club_profile_arr.stadium_loc_latitude,
                stadium_loc_longitude:
                  obj.club_profile_arr.stadium_loc_longitude,
                twitter_link: obj.club_profile_arr.twitter_link,
                facebook_link: obj.club_profile_arr.facebook_link,
                insta_link: obj.club_profile_arr.insta_link,
                email: obj.club_profile_arr.email,
                mobile: obj.club_profile_arr.mobile,
                address: obj.club_profile_arr.address,
                website: obj.club_profile_arr.website,
              });
            }
            if (obj.open_profile != 'NA') {
              this.setState({open_profile: obj.open_profile});
            }

            if (obj.news_video != 'NA') {
              this.setState({news_video: obj.news_video});
            }
            if (obj.jobs_arr != 'NA') {
              this.setState({jobs_arr: obj.jobs_arr});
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
    }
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
  saveclub = () => {
    // let url = config.baseURL + "recruiter_save_unsave.php";
    let url =
      config.baseURL +
      'recruiter_save_unsave.php?user_id=' +
      this.state.user_id +
      '&other_user_id=' +
      this.state.profile_arr.club_id +
      '&user_type=' +
      2;

    consolepro.consolelog('url', url);

    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog('run', obj);
        if (obj.success == 'true') {
          var msg = obj.msg;

          this.getclubDetails(1);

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
      <View style={{flex: 1, backgroundColor: Colors.whiteColor}}>
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.markAsOpenProfileModal}
          onRequestClose={() => {
            this.setState({markAsOpenProfileModal: false});
          }}>
          <View style={{flex: 1, backgroundColor: '#00000090', opacity: 4}}>
            <SafeAreaView
              style={{flex: 0, backgroundColor: Colors.whiteColor}}
            />
            <StatusBar
              barStyle="dark-content"
              backgroundColor={Colors.whiteColor}
              hidden={false}
              translucent={false}
              networkActivityIndicatorVisible={true}
            />
            <View
              style={{
                width: (mobileW * 90) / 100,
                height: (mobileW * 30) / 100,
                alignSelf: 'center',
                backgroundColor: Colors.whiteColor,
                marginTop: (mobileH * 40) / 100,
                borderRadius: (mobileW * 2) / 100,
              }}>
              <View
                style={{
                  width: (mobileW * 80) / 100,
                  alignSelf: 'center',
                  marginTop: (mobileW * 6) / 100,
                }}>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.3) / 100,
                    color: Colors.lightBlck,
                    textAlign: 'left',
                  }}>
                  {Lang_chg.are_you_sure_send_to_open_txt[config.language]}
                </Text>
              </View>

              <View
                style={{
                  width: (mobileW * 80) / 100,
                  paddingVertical: (mobileW * 2) / 100,
                  flexDirection: 'row',
                  alignSelf: 'center',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    this.setState({markAsOpenProfileModal: false}),
                      this.props.navigation.navigate('T_MarkAsOpenProfileForm');
                  }}
                  activeOpacity={0.7}
                  style={{width: (mobileW * 14) / 100}}>
                  <LinearGradient
                    style={{
                      borderRadius: (mobileW * 1) / 100,
                      width: (mobileW * 14) / 100,
                      paddingVertical: (mobileW * 1.3) / 100,
                      //marginLeft:mobileW*2/100,
                    }}
                    start={{x: 0, y: 1}}
                    end={{x: 0, y: 0}}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                        textAlign: 'center',
                      }}>
                      {Lang_chg.yes_txt[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    this.setState({markAsOpenProfileModal: false}),
                      this.props.navigation.navigate('T_MarkAsOpenProfileForm');
                  }}
                  activeOpacity={0.7}
                  style={{
                    borderRadius: (mobileW * 1) / 100,
                    width: (mobileW * 14) / 100,
                    paddingVertical: (mobileW * 1) / 100,
                    marginLeft: (mobileW * 5) / 100,
                    borderColor: Colors.lightGreen1,
                    borderWidth: 1,
                    borderRadius: (mobileW * 1) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.ButtonYellow,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.No[config.language]}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        {/*  */}
        <Modal
          animationType="slide"
          transparent
          visible={this.state.reportModal}
          onRequestClose={() => {}}>
          <View
            style={{
              flex: 1,
              backgroundColor: '#00000090',
              alignItems: 'center',
              justifyContent: 'flex-end',
              borderRadius: 0,
              paddingBottom: (mobileH * 2) / 100,
            }}>
            <SafeAreaView style={{flex: 0}} />
            <View
              style={{
                backgroundColor: Colors.whiteColor,
                alignItems: 'center',
                width: '88%',
                borderRadius: 15,
                paddingVertical: (mobileH * 1) / 100,
              }}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {}}
                style={{
                  paddingVertical: (mobileH * 1.3) / 100,
                  width: '100%',
                  alignItems: 'center',
                  borderBottomColor: Colors.whiteColor,
                  borderBottomWidth: 1,
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.black_color,
                  }}>
                  {Lang_chg.select_option_txt[config.language]}
                </Text>
              </TouchableOpacity>
              <View
                style={{
                  width: (mobileW * 88) / 100,
                  marginTop: (mobileW * 0.5) / 100,
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.greyColor,
                  alignSelf: 'center',
                  justifyContent: 'center',
                }}
              />

              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  this.setState({reportModal: false}),
                    this.props.navigation.navigate('ChatReport', {
                      other_user_id: this.state.club_id,
                      report_type: 0,
                    });
                }}
                style={{
                  paddingVertical: (mobileH * 1.3) / 100,
                  width: '100%',
                  alignItems: 'center',
                  borderBottomColor: Colors.whiteColor,
                  borderBottomWidth: 1,
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.greyColor,
                  }}>
                  {Lang_chg.report_txt[config.language]}
                </Text>
              </TouchableOpacity>
              <View
                style={{
                  width: (mobileW * 88) / 100,
                  marginTop: (mobileW * 0.5) / 100,
                  borderBottomWidth: 0.8,
                  borderBottomColor: Colors.greyColor,
                  alignSelf: 'center',
                  justifyContent: 'center',
                }}
              />
              <TouchableOpacity
                onPress={() => this.setState({reportModal: false})}
                style={{
                  paddingVertical: (mobileH * 2) / 100,
                  backgroundColor: Colors.whiteColor,
                  width: '100%',
                  alignItems: 'center',
                  borderRadius: 15,
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 4.3) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.redColor,
                  }}>
                  {Lang_chg.cancel_txt[config.language]}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        {this.state.loading_status == 1 && (
          <SafeAreaView style={{}}>
            <StatusBar
              hidden={false}
              //backgroundColor={Colors.back_color}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />
            {/* header */}
            <View
              style={{
                alignSelf: 'center',
                backgroundColor: this.state.club_color[0],
                width: (mobileW * 100) / 100,
              }}>
              <View
                style={{
                  alignSelf: 'center',
                  backgroundColor: this.state.club_color[0],
                  width: (mobileW * 95) / 100,
                  flexDirection: 'row',
                  paddingVertical: (mobileW * 3) / 100,
                }}>
                <TouchableOpacity
                  onPress={() => {
                    this.props.navigation.goBack();
                  }}
                  style={{width: (mobileW * 10) / 100, alignSelf: 'center'}}>
                  <Image
                    style={{
                      height: (mobileW * 5) / 100,
                      width: (mobileW * 5) / 100,
                      alignSelf: 'center',
                    }}
                    source={localimag.back}></Image>
                </TouchableOpacity>
                <View style={{width: (mobileW * 80) / 100}}>
                  <Text
                    style={{
                      color: Colors.white_color,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 4.5) / 100,
                      textAlign: 'center',
                      marginLeft: (mobileW * 3) / 100,
                    }}>
                    {Lang_chg.Details[config.language]}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => this.setState({reportModal: true})}
                  style={{width: (mobileW * 8) / 100}}>
                  <Image
                    style={{
                      height: (mobileW * 5) / 100,
                      width: (mobileW * 5) / 100,
                      alignSelf: 'center',
                    }}
                    source={localimag.dots}></Image>
                </TouchableOpacity>
              </View>

              <View
                style={{
                  alignSelf: 'center',
                  backgroundColor: this.state.club_color[0],
                  width: (mobileW * 95) / 100,
                  flexDirection: 'row',
                  paddingVertical: (mobileW * 3) / 100,
                  marginTop: (mobileW * 5) / 100,
                  marginBottom: (mobileW * 5) / 100,
                }}>
                <TouchableOpacity
                  style={{width: (mobileW * 20) / 100, alignSelf: 'center'}}>
                  <Image
                    style={{
                      height: (mobileW * 15) / 100,
                      width: (mobileW * 15) / 100,
                      alignSelf: 'center',
                    }}
                    source={{
                      uri: config.img_url + this.state.club_image,
                    }}></Image>
                </TouchableOpacity>
                <View
                  style={{
                    width: (mobileW * 50) / 100,
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={{
                      color: Colors.white_color,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 4.2) / 100,
                    }}>
                    {this.state.club_name}
                  </Text>
                  <Text
                    style={{
                      color: Colors.white_color,
                      fontFamily: Font.FontMedium,
                      fontSize: (mobileW * 2.9) / 100,
                    }}>
                    Founded in {this.state.founded_years}
                  </Text>
                </View>
                {/* <View
                        //    onPress={() => this.props.navigation.navigate('SendProposal')}
                          style={{alignSelf:'center', borderRadius:mobileW*5/100, paddingHorizontal:mobileW*2/100,height:mobileH*4/100, backgroundColor:Colors.whiteColor,alignItems:'center',justifyContent:'center'}}>
                         <Text style={{
                                    color: Colors.ButtonGreen,
                                    fontFamily: Font.FontMedium,
                                    fontSize: mobileW * 2.9 / 100,
                                }}>{Lang_chg.sendproposal[config.language]}
                                </Text>
                         </View> */}
                <View
                  style={{
                    width: (mobileW * 23) / 100,
                    justifyContent: 'center',
                  }}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => {
                      this.state.free_version == 0 &&
                      this.state.subscription_status == 0
                        ? config.subscription_alert(this.props.navigation)
                        : this.props.navigation.navigate('SendProposal', {
                            project_id: 0,
                            club_id: this.state.club_id,
                          });
                    }}
                    style={{
                      width: (mobileW * 22) / 100,
                      backgroundColor: Colors.whiteColor,
                      borderRadius: (mobileW * 8) / 100,
                      paddingVertical: (mobileW * 1.8) / 100,
                      shadowColor: '#000',
                      shadowOffset: {
                        width: 0,
                        height: 8,
                      },
                      shadowOpacity: 0.46,
                      shadowRadius: 11.14,

                      elevation: 17,
                    }}>
                    <Text
                      style={{
                        color: '#2d7748',
                        fontFamily: Font.FontBold,
                        fontSize: (mobileW * 2.33) / 100,
                        textAlign: 'center',
                      }}>
                      {Lang_chg.sendproposal[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* tab view start */}
            <View>
              <FlatList
                data={this.state.headerList}
                contentContainerStyle={{
                  marginTop: (mobileW * 7) / 100,
                  marginVertical: (mobileH * 1) / 100,
                }}
                //numColumns={5}
                horizontal={true}
                scrollEnabled={false}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                renderItem={({item, index}) => (
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => {
                      this.getView(item, index);
                    }}
                    style={[
                      {
                        paddingBottom: (mobileH * 1) / 100,
                        width: (mobileW * 33) / 100,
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
            <ScrollView
              style={{backgroundColor: '#fff'}}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: (mobileH * 40) / 100,
              }}
              keyboardDismissMode="interactive"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}>
              {/* profil tab view */}
              {this.state.tabId == 0 && (
                <View>
                  {/* general */}
                  <View style={styles.headingView}>
                    <View style={styles.headingtxtView}>
                      <Text style={styles.headingtxt}>
                        {Lang_chg.general[config.language]}
                      </Text>
                    </View>
                  </View>
                  {/* fullname */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*1/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.fullname_txt[config.language]}
                      </Text>
                    </View>
                    <View style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>{this.state.club_name}</Text>
                    </View>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* founded */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.founded[config.language]}
                      </Text>
                    </View>
                    <View style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>
                        {this.state.founded_years}
                      </Text>
                    </View>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* club colors */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.clubColors[config.language]}
                      </Text>
                    </View>
                    <View
                      style={[styles.nameTxtView, {alignItems: 'flex-end'}]}>
                      {/* <Image  style={{height:mobileW*3/100,
                                    width:mobileW*3/100,
                                    alignSelf:'center'
                                }}
                            source={localimag.groupColor1}>
                    </Image>  */}
                      <View
                        style={{
                          borderRadius: 50,
                          borderWidth: (mobileW * 1.5) / 100,
                          borderColor: this.state.club_color[0],
                          height: (mobileW * 3) / 100,
                          marginRight: (mobileW * 1) / 100,
                          width: (mobileW * 3) / 100,
                          backgroundColor: this.state.club_color[0],
                        }}></View>
                      {this.state.club_color.length > 1 && (
                        <View
                          style={{
                            borderRadius: 50,
                            borderWidth: (mobileW * 1.5) / 100,
                            borderColor: this.state.club_color[1],
                            height: (mobileW * 3) / 100,
                            width: (mobileW * 3) / 100,
                            backgroundColor: this.state.club_color[1],
                          }}></View>
                      )}
                    </View>
                  </View>
                  {/* line */}
                  {/* <View style={styles.line}></View> */}
                  {/* stadium */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      backgroundColor: '#EDEDED',
                      //marginBottom:mobileW*3/100,
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <View style={styles.headingtxtView}>
                      <Text style={styles.headingtxt}>
                        {Lang_chg.stadium[config.language]}
                      </Text>
                    </View>
                  </View>
                  {/* stadium  image*/}
                  <Image
                    style={{
                      height: (mobileW * 40) / 100,
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      resizeMode: 'cover',
                    }}
                    source={localimag.stadium}></Image>
                  {/* name */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      marginTop: (mobileW * 2) / 100,
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.Name[config.language]}
                      </Text>
                    </View>
                    <View style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>{this.state.club_name}</Text>
                    </View>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* capacity */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.capacity[config.language]}
                      </Text>
                    </View>
                    <View style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>
                        {this.state.stadium_capacity}
                      </Text>
                    </View>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* opened */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.opened[config.language]}
                      </Text>
                    </View>
                    <View style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>
                        {this.state.opened_year}
                      </Text>
                    </View>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* location */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.location[config.language]}
                      </Text>
                    </View>
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => {
                        this.state.stadium_location != '' &&
                          Linking.openURL(
                            'http://maps.google.com/?q=' +
                              this.state.stadium_location,
                          );
                      }}
                      style={styles.nameTxtView}>
                      <Text
                        style={{
                          color: Colors.theme_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 3.3) / 100,
                          marginLeft: (mobileW * 1) / 100,
                        }}>
                        {Lang_chg.navigate[config.language]}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {/* location  image*/}
                  {this.state.stadium_loc_latitude != '' && (
                    <MapView
                      followsUserLocation={true}
                      // onUserLocationChange={event =>this.getCoordinates(this)}
                      style={{
                        width: (mobileW * 100) / 100,
                        height: (mobileW * 40) / 100,
                        alignSelf: 'center',
                        marginTop: (mobileW * 3) / 100,
                      }}
                      region={this.getCoordinates(this)}
                      zoomEnabled={false}
                      scrollEnabled={false}
                      provider={PROVIDER_GOOGLE}
                      minZoomLevel={2}
                      maxZoomLevel={20}
                      rotateEnabled={true}
                      pitchEnabled={true}
                      showsUserLocation={true}
                      userLocationPriority="high"
                      moveOnMarkerPress={false}
                      showsMyLocationButton={false}
                      showsScale={true} // also this is not working
                      showsCompass={true} // and this is not working
                      showsPointsOfInterest={true} // this is not working either
                      showsBuildings={true} // and finally, this isn't working either
                      onMapReady={this.onMapReady}
                      draggable>
                      <MapView.Marker
                        draggable
                        coordinate={{
                          latitude: parseFloat(this.state.stadium_loc_latitude),
                          longitude: parseFloat(
                            this.state.stadium_loc_longitude,
                          ),
                          latitudeDelta: 0.0922,
                          longitudeDelta: 0.0421,
                        }}
                        onDragEnd={e =>
                          alert(JSON.stringify(e.nativeEvent.coordinate))
                        }
                        // title={this.state.username != null ? this.state.username : 'Guest user'}
                        // description={'Your are here location'}
                      ></MapView.Marker>
                    </MapView>
                  )}

                  {/* Contact */}
                  <View style={styles.headingView}>
                    <View style={styles.headingtxtView}>
                      <Text style={styles.headingtxt}>
                        {Lang_chg.Contact[config.language]}
                      </Text>
                    </View>
                  </View>
                  {/* Address */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.address_txt[config.language]}
                      </Text>
                    </View>
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => {
                        this.state.address != '' &&
                          Linking.openURL(
                            'http://maps.google.com/?q=' + this.state.address,
                          );
                      }}
                      style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>{this.state.address}</Text>
                    </TouchableOpacity>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* phone */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.Phone[config.language]}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => {
                        this.openDialScreen(this.state.mobile);
                      }}
                      style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>{this.state.mobile}</Text>
                    </TouchableOpacity>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* email */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.email_txt[config.language]}
                      </Text>
                    </View>
                    <View style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>{this.state.email}</Text>
                    </View>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* website */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View style={styles.listTxtView}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.Website[config.language]}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => {
                        Linking.openURL(this.state.website).catch(err =>
                          alert('Please check url'),
                        );
                      }}
                      style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>{this.state.website}</Text>
                    </TouchableOpacity>
                  </View>
                  {/* line */}
                  <View style={styles.line}></View>
                  {/* Contact */}
                  {(this.state.facebook_link != '' ||
                    this.state.insta_link != '' ||
                    this.state.twitter_link != '') && (
                    <View style={styles.headingView}>
                      <View style={styles.headingtxtView}>
                        <Text style={styles.headingtxt}>
                          {Lang_chg.SocialMedia[config.language]}
                        </Text>
                      </View>
                    </View>
                  )}
                  {/* facebook */}
                  {this.state.facebook_link != '' && (
                    <>
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: 'center',
                          //paddingVertical:mobileW*2/100,
                          flexDirection: 'row',
                        }}>
                        <View style={styles.listTxtView}>
                          <Text style={styles.listtxt}>
                            {Lang_chg.Facebook[config.language]}
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => {
                            Linking.openURL(this.state.facebook_link).catch(
                              err => alert('Please check url'),
                            );
                          }}
                          style={styles.nameTxtView}>
                          <Text style={styles.nametxt}>
                            {this.state.facebook_link}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      {/* line */}
                      <View style={styles.line}></View>
                    </>
                  )}
                  {/* Instagram */}
                  {this.state.insta_link != '' && (
                    <>
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: 'center',
                          //paddingVertical:mobileW*2/100,
                          flexDirection: 'row',
                        }}>
                        <View style={styles.listTxtView}>
                          <Text style={styles.listtxt}>
                            {Lang_chg.Instagram[config.language]}
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => {
                            Linking.openURL(this.state.insta_link).catch(err =>
                              alert('Please check url'),
                            );
                          }}
                          style={styles.nameTxtView}>
                          <Text style={styles.nametxt}>
                            {this.state.insta_link}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      {/* line */}
                      <View style={styles.line}></View>
                    </>
                  )}
                  {/* Twitter */}
                  {this.state.twitter_link != '' && (
                    <>
                      <View
                        style={{
                          width: (mobileW * 85) / 100,
                          alignSelf: 'center',
                          //paddingVertical:mobileW*2/100,
                          flexDirection: 'row',
                        }}>
                        <View style={styles.listTxtView}>
                          <Text style={styles.listtxt}>
                            {Lang_chg.Twitter[config.language]}
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => {
                            Linking.openURL(this.state.twitter_link).catch(
                              err => alert('Please check url'),
                            );
                          }}
                          style={styles.nameTxtView}>
                          <Text style={styles.nametxt}>
                            {this.state.twitter_link}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      {/* line */}
                      <View style={styles.line}></View>
                    </>
                  )}
                </View>
              )}
              {/* squad */}
              {this.state.tabId == 1 && (
                <>
                  {this.state.open_profile != 'NA' ? (
                    <View
                      style={{
                        width: (mobileW * 95) / 100,
                        alignSelf: 'center',
                      }}>
                      <View style={styles.headingView}>
                        <View style={styles.headingtxtView}>
                          <Text style={styles.headingtxt}>
                            {Lang_chg.Goalkeeper[config.language]}
                          </Text>
                        </View>
                      </View>
                      <FlatList
                        data={this.state.open_profile}
                        contentContainerStyle={{
                          paddingBottom: (mobileW * 4) / 100,
                        }}
                        numColumns={3}
                        showsHorizontalScrollIndicator={false}
                        renderItem={({item, index}) => (
                          <View
                            style={{
                              width: (mobileW * 30) / 100,
                              alignSelf: 'center',
                              marginTop: (mobileH * 2) / 100,
                            }}>
                            <TouchableOpacity
                              activeOpacity={0.8}
                              style={styles.RecruiterView}>
                              <View style={styles.RecruiterView1}>
                                <Image
                                  source={localimag.Boy2}
                                  style={{
                                    height: (mobileW * 14) / 100,
                                    width: (mobileW * 14) / 100,
                                    borderRadius: (mobileW * 10) / 100,
                                  }}
                                />
                                <Text style={styles.Nametxt}>{item.name}</Text>
                                <Text style={styles.Emailtxt}>
                                  {item.position_name}
                                </Text>
                                <View
                                  style={[
                                    {
                                      width: '100%',
                                      flexDirection: 'row',
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                    },
                                  ]}>
                                  <Image
                                    source={{
                                      uri:
                                        config.img_url + item.nationality_image,
                                    }}
                                    style={{
                                      height: (mobileW * 3) / 100,
                                      width: (mobileW * 4) / 100,
                                      marginTop: (mobileW * 1) / 100,
                                    }}></Image>

                                  <Text
                                    style={{
                                      marginLeft: (mobileW * 1.5) / 100,
                                      fontSize: (mobileW * 2.5) / 100,
                                      fontFamily: Font.FontMedium,
                                      color: Colors.greyColor,
                                      marginTop: (mobileH * 0.5) / 100,
                                    }}>
                                    {item.nationality_name}
                                  </Text>
                                </View>
                              </View>
                            </TouchableOpacity>
                          </View>
                        )}></FlatList>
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
                        {Lang_chg.noopenprofile[config.language]}
                      </Text>
                    </View>
                  )}
                </>
              )}
              {/* proposals  */}
              {this.state.tabId == 2 && (
                <>
                  {this.state.jobs_arr != 'NA' ? (
                    <View
                      style={{
                        width: (mobileW * 100) / 100,
                        alignSelf: 'center',
                      }}>
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 3.5) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.lightBlck,
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          {Lang_chg.RecentProposal}
                        </Text>
                      </View>
                      {/* <FlatList
                                    data={this.state.jobs_arr}
                                    horizontal={true}
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{}}
                                    renderItem={({ item, index }) =>
                                    <> */}
                      {this.state.jobs_arr.map(data => {
                        return (
                          <View
                            style={{
                              width: (mobileW * 100) / 100,
                              alignSelf: 'center',
                            }}>
                            <View
                              style={{
                                width: (mobileW * 90) / 100,
                                alignSelf: 'center',
                                flexDirection: 'row',
                                marginTop: (mobileW * 5) / 100,
                              }}>
                              <View
                                style={{
                                  width: (mobileW * 20) / 100,
                                  alignSelf: 'center',
                                  height: (mobileW * 30) / 100,
                                }}>
                                <Image
                                  source={{
                                    uri: config.img_url + data.club_image,
                                  }}
                                  style={{
                                    height: (mobileW * 15) / 100,
                                    width: (mobileW * 15) / 100,
                                  }}
                                />
                              </View>
                              <View
                                style={{
                                  width: (mobileW * 70) / 100,
                                  alignSelf: 'center',
                                }}>
                                <View
                                  style={{
                                    width: (mobileW * 70) / 100,
                                    alignSelf: 'center',
                                    flexDirection: 'row',
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 70) / 100,
                                      alignSelf: 'center',
                                    }}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.black_color,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}>
                                      {data.position_name}
                                    </Text>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                      }}>
                                      <View>
                                        <View
                                          style={{width: (mobileW * 5) / 100}}>
                                          <Image
                                            source={{
                                              uri:
                                                config.img_url +
                                                data.NationalityImage
                                                  .nationality_image,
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
                                              fontSize: (mobileW * 2.7) / 100,
                                              fontFamily: Font.FontMedium,
                                              color: Colors.black_color,
                                              marginTop: (mobileH * 0.5) / 100,
                                            }}>
                                            {
                                              data.NationalityImage
                                                .nationality_name
                                            }
                                          </Text>
                                        </View>
                                      </View>
                                      <TouchableOpacity
                                        activeOpacity={0.7}
                                        // onPress={() => this.props.navigation.navigate('SendProposal', { 'project_id': data.project_id })}
                                        onPress={() => {
                                          this.state.free_version == 0 &&
                                          this.state.subscription_status == 0
                                            ? config.subscription_alert(
                                                this.props.navigation,
                                              )
                                            : this.props.navigation.navigate(
                                                'SendProposal',
                                                {
                                                  project_id: data.project_id,
                                                  club_id: this.state.club_id,
                                                },
                                              );
                                        }}
                                        style={{
                                          width: (mobileW * 22) / 100,
                                          backgroundColor: Colors.theme_color,
                                          borderRadius: (mobileW * 8) / 100,
                                          height: (mobileH * 3) / 100,
                                          shadowColor: Colors.theme_color,
                                          shadowOffset: {
                                            width: 0,
                                            height: 8,
                                          },
                                          shadowOpacity: 0.46,
                                          shadowRadius: 11.14,

                                          elevation: 17,
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                        }}>
                                        <Text
                                          style={{
                                            color: Colors.whiteColor,
                                            fontFamily: Font.FontBold,
                                            fontSize: (mobileW * 2.33) / 100,
                                            textAlign: 'center',
                                          }}>
                                          {
                                            Lang_chg.sendproposal[
                                              config.language
                                            ]
                                          }
                                        </Text>
                                      </TouchableOpacity>
                                    </View>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 70) / 100,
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
                                        color: Colors.greyColor,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}>
                                      {data.from_date} to {data.to_date}
                                    </Text>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 70) / 100,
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
                                        color: Colors.greyColor,
                                        marginTop: (mobileH * 0.5) / 100,
                                      }}>
                                      {data.age}Y/O
                                    </Text>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 70) / 100,
                                    alignSelf: 'center',
                                    flexDirection: 'row',
                                    marginTop: (mobileW * 1) / 100,
                                  }}>
                                  <Text
                                    numberOfLines={2}
                                    style={{
                                      fontSize: (mobileW * 3) / 100,
                                      fontFamily: Font.FontMedium,
                                      color: Colors.greyColor,
                                      marginTop: (mobileH * 0.5) / 100,
                                    }}>
                                    {data.project_description}
                                  </Text>
                                </View>
                              </View>
                            </View>
                            {/* line */}
                            <View
                              style={[
                                {marginTop: (mobileW * 3) / 100},
                                styles.line,
                              ]}></View>
                          </View>
                        );
                      })}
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
                        {Lang_chg.nojobs[config.language]}
                      </Text>
                    </View>
                  )}
                </>
              )}
              {/* news/video Tab start */}
              {this.state.tabId == 3 && (
                <>
                  {this.state.news_video != 'NA' ? (
                    <View style={{}}>
                      <FlatList
                        data={this.state.news_video}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                          paddingBottom: (mobileH * 10) / 100,
                        }}
                        renderItem={({item, index}) => (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              marginBottom: (mobileW * 3) / 100,
                              backgroundColor: Colors.whiteColor,
                              elevation: 5,
                              shadowColor: '#000',
                              shadowOffset: {width: 0, height: 1},
                              shadowOpacity: 0.1,
                              shadowRadius: 5,
                              borderBottomLeftRadius: (mobileW * 1) / 100,
                              borderBottomRightRadius: (mobileW * 1) / 100,
                              // borderColor: 'red',
                              //borderRadius: mobileW * 2 / 100,
                              //borderWidth: mobileW * 1 / 100,
                            }}>
                            <TouchableOpacity
                              style={{
                                height: (mobileW * 50) / 100,
                                width: (mobileW * 90) / 100,
                              }}
                              activeOpacity={1}
                              onPress={() => {
                                item.type == 0
                                  ? this.props.navigation.navigate(
                                      'ViewImage',
                                      {image: item.photo_video},
                                    )
                                  : this.props.navigation.navigate(
                                      'Video_play',
                                      {
                                        thumbnail_img: item.image_thum,
                                        video: item.photo_video,
                                      },
                                    );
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
                                    ? {uri: config.img_url + item.photo_video}
                                    : {uri: config.img_url + item.image_thum}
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
                            </TouchableOpacity>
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
                                  color: Colors.Grey2,
                                  fontFamily: Font.FontBold,
                                  fontSize: (mobileW * 3) / 100,
                                }}>
                                {item.description}
                              </Text>
                              <Text
                                style={{
                                  color: Colors.Grey2,
                                  fontFamily: Font.FontBold,
                                  fontSize: (mobileW * 2.5) / 100,
                                  paddingVertical: (mobileW * 2) / 100,
                                }}>
                                {item.createtime}
                              </Text>
                            </View>
                          </View>
                        )}></FlatList>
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
                        {Lang_chg.novideos[config.language]}
                      </Text>
                    </View>
                  )}
                </>
              )}
            </ScrollView>
          </SafeAreaView>
        )}
      </View>
    );
  }
}
export default ClubDetail;
const styles = StyleSheet.create({
  line: {
    width: (mobileW * 100) / 100,
    height: (mobileW * 0.5) / 100,
    backgroundColor: Colors.lightGray,
  },
  listtxt: {
    color: Colors.Grey2,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 3.3) / 100,
  },
  listTxtView: {
    width: (mobileW * 30) / 100,
    paddingTop: (mobileW * 2) / 100,
    paddingBottom: (mobileW * 2) / 100,
  },
  nametxt: {
    color: Colors.black_color,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 3.3) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  nameTxtView: {
    width: (mobileW * 55) / 100,
    paddingTop: (mobileW * 2) / 100,
    paddingBottom: (mobileW * 2) / 100,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  headingtxt: {
    color: Colors.black_color,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 4) / 100,
  },
  headingtxtView: {
    width: (mobileW * 85) / 100,
    alignSelf: 'center',
    paddingTop: (mobileW * 2) / 100,
    paddingBottom: (mobileW * 2) / 100,
  },
  headingView: {
    width: (mobileW * 100) / 100,
    alignSelf: 'center',
    backgroundColor: '#EDEDED',
    marginBottom: (mobileW * 3) / 100,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  Nametxt: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },

  // -------------open profile--------------

  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 1.5) / 100,
    height: (mobileH * 5.7) / 100,
  },
  justifyContentStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    alignItems: 'center',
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
    width: (mobileW * 5) / 100,
    height: (mobileW * 5) / 100,
  },
  SearchInput: {
    color: Colors.black_color,
    width: (mobileW * 75) / 100,
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
  },
  SearchView: {
    marginTop: (mobileH * 3.5) / 100,
    // marginBottom: mobileH * 1.2 / 100,
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: (mobileH * 6.5) / 100,
    borderRadius: (mobileW * 7) / 100,
    borderColor: Colors.Grey2,
    borderWidth: (mobileW * 0.1) / 100,
    backgroundColor: Colors.whiteColor,
  },
  RecruiterView: {
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    backgroundColor: Colors.whiteColor,
    width: (mobileW * 29) / 100,
    //borderRadius: mobileW * 2 / 100,
    alignItems: 'center',
    alignSelf: 'center',
    paddingVertical: (mobileH * 1) / 100,
    marginLeft: (mobileW * 3) / 100,
    //marginTop: mobileW *  / 100,
    //bottom:mobileH*1/100,
    marginBottom: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 25) / 100,
    alignItems: 'center',
  },
  Nametxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.5) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 2.9) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.DarkGreen,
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
});
