import React, {Component} from 'react';
import {
  Text,
  SectionList,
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
const data = [
  {
    title: 'Goalkeeper',
    data: [
      {player_name: 'jack', nationality_name: 'England'},
      {player_name: 'tyler', nationality_name: 'Uk'},
    ],
  },
  {
    title: 'Emails',
    data: [
      {player_name: 'jam', nationality_name: 'german'},
      {player_name: 'elvish', nationality_name: 'Uk'},
    ],
  },
];
class T_Profile extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 0,
      markAsOpenProfileModal: false,
      headerList: [
        {id: 0, name: Lang_chg.Profile[config.language], status: true},
        {id: 1, name: Lang_chg.squad[config.language], status: false},
        {id: 2, name: Lang_chg.openProfile[config.language], status: false},
        {id: 3, name: Lang_chg.job[config.language], status: false},
        {id: 4, name: Lang_chg.newsvideo[config.language], status: false},
      ],

      user_details: '',
      user_type: '',
      club_profile_arr: 'NA',
      club_squad: 'NA',
      open_profile: 'NA',
      open_profile: 'NA',
      jobs_arr: 'NA',
      news_video: 'NA',
      club_color: '#fff',
      club_color1: '#fff',
      selected_player_id: '',
      subscription_status: 0,
      loading_status: 0,
      latdelta: '0.0922',
      longdelta: '0.0421',
      stadium_loc_latitude: '',
      stadium_loc_longitude: '',
    };
  }

  componentDidMount() {
    consolepro.consolelog('iam create password');
    // this._willBlurSubscription = this.props.navigation.addListener('blur', payload =>
    //     BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress)
    // );
    this.focusListener = this.props.navigation.addListener('focus', () => {
      this.setState({});
      this.setProfile();
      this.getClubHome();
    });
    this.setProfile();
    this.getClubHome();
  }

  // ===========FOR MAP==========
  getCoordinates = region => {
    consolepro.consolelog(
      'latitude123',
      this.state.club_profile_arr.stadium_loc_latitude,
    );
    consolepro.consolelog('longitude123', this.state.stadium_loc_longitude);
    return {
      latitude: parseFloat(this.state.club_profile_arr.stadium_loc_latitude),
      longitude: parseFloat(this.state.club_profile_arr.stadium_loc_longitude),
      latitudeDelta: parseFloat(this.state.latdelta),
      longitudeDelta: parseFloat(this.state.longdelta),
    };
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

  setProfile = async () => {
    let user_arr = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('user_arr', user_arr);
    if (user_arr != null) {
      this.setState({
        user_details: user_arr,
        user_type: user_arr.user_type,
        user_id: user_arr.user_id,
        club_name: user_arr.name,
        club_img: user_arr.image,
        stadium_image: user_arr.stadium_image,
        stadium_image: user_arr.stadium_image,
        club_founded: user_arr.club,
        subscription_status: user_arr.subscription_status,
      });
    }
  };

  getClubHome = async page => {
    let user_id = await localStorage.getItemString('user_id');
    if (user_id != null) {
      let url = config.baseURL + 'club_full_profile.php?user_id=' + user_id;
      consolepro.consolelog('url', url);
      apifuntion
        .getApi(url, page)
        .then(obj => {
          consolepro.consolelog(obj);
          if (obj.success == 'true') {
            consolepro.consolelog('obj', obj);

            this.setState({refresh: false, loading_status: 1});
            var club_profile_arr = obj.club_profile_arr;
            consolepro.consolelog(
              'club_profile_arr index',
              club_profile_arr.club_color,
            );
            consolepro.consolelog(
              'club_profile_arr index 0',
              club_profile_arr.club_color[0],
            );
            consolepro.consolelog(
              'club_profile_arr index 1',
              club_profile_arr.club_color[1],
            );
            this.setState({
              club_color: club_profile_arr.club_color[0],
              club_color1: club_profile_arr.club_color[1],
            });
            if (club_profile_arr != 'NA') {
              this.setState({club_profile_arr: club_profile_arr});
              if (club_profile_arr.stadium_loc_latitude != '') {
                this.setState({
                  stadium_loc_latitude: club_profile_arr.stadium_loc_latitude,
                  stadium_loc_longitude: club_profile_arr.stadium_loc_longitude,
                });
              } else {
                this.setState({
                  stadium_loc_latitude: '37.0902',
                  stadium_loc_longitude: '95.7129',
                });
              }
            }
            if (obj.club_squad != 'NA') {
              this.setState({club_squad: obj.club_squad});
            }
            consolepro.consolelog('obj.club_squad', obj.club_squad);
            if (obj.open_profile != 'NA') {
              this.setState({open_profile: obj.open_profile});
            }
            if (obj.jobs_arr != 'NA') {
              this.setState({jobs_arr: obj.jobs_arr});
            }
            if (obj.news_video != 'NA') {
              this.setState({news_video: obj.news_video});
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

  subscription_alert = async page => {
    Alert.alert(
      'Confirm',
      'Please Buy Subscription First',
      [
        {
          text: msgTitle.cancel[0],
        },
        {
          text: msgTitle.ok[0],
          onPress: () => {
            this.props.navigation.navigate('SignupStep6BuySubscription', {
              pagenev: 1,
            });
          },
        },
      ],
      {cancelable: false},
    );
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
                      this.props.navigation.navigate(
                        'T_MarkAsOpenProfileForm',
                        {player_id: this.state.selected_player_id},
                      );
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
                    this.setState({markAsOpenProfileModal: false});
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
                backgroundColor: Colors.DrakPink,
                width: (mobileW * 100) / 100,
              }}>
              <View
                style={{
                  alignSelf: 'center',
                  backgroundColor: Colors.DrakPink,
                  width: (mobileW * 95) / 100,
                  flexDirection: 'row',
                  marginTop: (mobileH * 0.2) / 100,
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
                <View style={{width: (mobileW * 55) / 100}}>
                  <Text
                    style={{
                      color: Colors.white_color,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 4.5) / 100,
                      textAlign: 'center',
                      marginLeft: (mobileW * 15) / 100,
                    }}>
                    {Lang_chg.Profile[config.language]}
                  </Text>
                </View>
                <View style={{width: (mobileW * 30) / 100}}>
                  <TouchableOpacity
                    onPress={() =>
                      this.props.navigation.navigate('T_Settings', {
                        type: this.state.user_type,
                      })
                    }
                    style={{
                      width: (mobileW * 25) / 100,
                      backgroundColor: Colors.DrakPink,
                      borderRadius: (mobileW * 8) / 100,
                      paddingVertical: (mobileW * 1.5) / 100,
                      borderColor: Colors.whiteColor,
                      borderWidth: 0.5,
                      elevation: 5,
                      shadowColor: '#000',
                      shadowOffset: {width: 0, height: 1},
                      shadowOpacity: 0.1,
                      shadowRadius: 5,
                      justifyContent: 'center',
                      alignSelf: 'flex-end',
                      flexDirection: 'row',
                    }}>
                    <Image
                      style={{
                        height: (mobileW * 3.5) / 100,
                        width: (mobileW * 3.5) / 100,
                        marginRight: (mobileW * 1) / 100,
                        marginTop: (mobileW * 0.5) / 100,
                      }}
                      source={localimag.settings}></Image>
                    <Text
                      style={{
                        color: Colors.whiteColor,
                        fontFamily: Font.FontMedium,
                        fontSize: (mobileW * 3.3) / 100,
                      }}>
                      {Lang_chg.settings[config.language]}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View
                style={{
                  alignSelf: 'center',
                  backgroundColor: Colors.DrakPink,
                  width: (mobileW * 95) / 100,
                  flexDirection: 'row',
                  paddingVertical: (mobileW * 3) / 100,
                  marginTop: (mobileW * 5) / 100,
                  marginBottom: (mobileW * 5) / 100,
                }}>
                <TouchableOpacity
                  style={{width: (mobileW * 22) / 100, alignSelf: 'center'}}>
                  <Image
                    style={{
                      height: (mobileW * 18) / 100,
                      width: (mobileW * 18) / 100,
                      //alignSelf:'center'
                    }}
                    source={{
                      uri: config.img_url + this.state.user_details.image,
                    }}></Image>
                </TouchableOpacity>
                <View
                  style={{
                    width: (mobileW * 75) / 100,
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={{
                      color: Colors.white_color,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 4.4) / 100,
                    }}>
                    {this.state.user_details.name}
                  </Text>
                  <Text
                    style={{
                      color: Colors.white_color,
                      fontFamily: Font.FontMedium,
                      fontSize: (mobileW * 3) / 100,
                    }}>
                    Founded in {this.state.user_details.founded_years}
                  </Text>
                </View>
              </View>
            </View>

            {/* tab view start */}
            <View>
              <FlatList
                data={this.state.headerList}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={{
                  marginTop: (mobileW * 7) / 100,
                  marginVertical: (mobileH * 1) / 100,
                }}
                horizontal={true}
                //scrollEnabled={false}
                showsHorizontalScrollIndicator={false}
                renderItem={({item, index}) => (
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => {
                      this.getView(item, index);
                    }}
                    style={[
                      {
                        paddingBottom: (mobileH * 2) / 100,
                        width: (mobileW * 25) / 100,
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
                    <View
                      style={{
                        width: (mobileW * 85) / 100,
                        alignSelf: 'center',
                        paddingVertical: (mobileW * 5) / 100,
                        // paddingBottom:mobileW*3/100,
                      }}>
                      {/* <Text style={styles.headingtxt}>{Lang_chg.general[config.language]}</Text> */}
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
                      <Text style={styles.nametxt}>
                        {this.state.club_profile_arr.club_name}
                      </Text>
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
                        {this.state.club_profile_arr.founded_years}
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
                      style={[
                        styles.nameTxtView,
                        {
                          alignItems: 'center',
                        },
                      ]}>
                      {/* this.state.club_profile_arr.founded_years */}

                      <View
                        style={{
                          borderRadius: 50,
                          borderWidth: (mobileW * 1.5) / 100,
                          borderColor: this.state.club_color,
                          height: (mobileW * 3) / 100,
                          marginRight: (mobileW * 1) / 100,
                          width: (mobileW * 3) / 100,
                          backgroundColor: this.state.club_color,
                        }}></View>

                      <View
                        style={{
                          borderRadius: 50,
                          borderWidth: (mobileW * 1.5) / 100,
                          borderColor: this.state.club_color1,
                          height: (mobileW * 3) / 100,
                          width: (mobileW * 3) / 100,
                          backgroundColor: this.state.club_color1,
                        }}></View>
                    </View>
                  </View>

                  <View style={styles.line}></View>
                  {/* line */}
                  {/* <View style={styles.line}></View> */}
                  {/* stadium */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      alignSelf: 'center',
                      backgroundColor: Colors.new_color,
                      //marginBottom:mobileW*3/100,
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <View
                      style={{
                        width: (mobileW * 85) / 100,
                        alignSelf: 'center',
                        paddingTop: (mobileW * 2) / 100,
                        paddingBottom: (mobileW * 2) / 100,
                      }}>
                      <Text
                        style={{
                          color: Colors.black_color,
                          fontFamily: Font.FontSemiBold,
                          fontSize: (mobileW * 4.2) / 100,
                        }}>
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
                    source={{
                      uri:
                        config.img_url +
                        this.state.club_profile_arr.stadium_image,
                    }}></Image>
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
                      <Text style={styles.nametxt}>
                        {this.state.club_profile_arr.stadium_name}
                      </Text>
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
                        {this.state.club_profile_arr.stadium_capacity}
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
                        {this.state.club_profile_arr.opened_year}
                      </Text>
                    </View>
                  </View>
                  {/* line */}
                  <View
                    style={{
                      width: (mobileW * 100) / 100,
                      height: (mobileW * 0.5) / 100,
                      backgroundColor: Colors.lightGray,
                      // marginBottom: mobileH * 2 / 100
                    }}></View>
                  {/* location */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View
                      style={{
                        width: (mobileW * 30) / 100,
                        // paddingTop: mobileW * 1.1 / 100,
                        // paddingTop:-mobileH*1/100,
                        paddingTop: (mobileW * 2) / 100,
                        paddingBottom: (mobileW * 2) / 100,
                      }}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.location[config.language]}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => {
                        Linking.openURL(
                          'http://maps.google.com/?q=' +
                            this.state.club_profile_arr.stadium_location,
                        );
                      }}
                      style={{
                        width: (mobileW * 55) / 100,
                        // paddingTop: mobileW * 2 / 100,
                        // paddingTop:-mobileH*1/100,
                        paddingBottom: (mobileW * 2) / 100,
                        paddingTop: (mobileW * 2) / 100,
                        flexDirection: 'row',
                        justifyContent: 'flex-end',
                      }}>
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
                  {this.state.club_profile_arr != 'NA' && (
                    <MapView
                      followsUserLocation={true}
                      // onUserLocationChange={event =>this.getCoordinates(this)}
                      style={{
                        width: (mobileW * 100) / 100,
                        height: (mobileW * 40) / 100,
                        alignSelf: 'center',
                        marginTop: (mobileW * 3) / 100,
                        borderRadius: (mobileW * 5) / 100,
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
                          latitude: parseFloat(
                            this.state.club_profile_arr.stadium_loc_latitude,
                          ),
                          longitude: parseFloat(
                            this.state.club_profile_arr.stadium_loc_longitude,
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
                            'http://maps.google.com/?q=' +
                              this.state.club_profile_arr.address,
                          );
                      }}
                      style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>
                        {this.state.club_profile_arr.address}
                      </Text>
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
                      activeOpacity={1}
                      onPress={() => {
                        this.openDialScreen(this.state.club_profile_arr.mobile);
                      }}
                      style={styles.nameTxtView}>
                      <Text style={styles.nametxt}>
                        {this.state.club_profile_arr.mobile}
                      </Text>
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
                      <Text style={styles.nametxt}>
                        {this.state.club_profile_arr.email}
                      </Text>
                    </View>
                  </View>
                  {/* line */}
                  <View
                    style={{
                      idth: (mobileW * 100) / 100,
                      height: (mobileW * 0.5) / 100,
                      backgroundColor: Colors.lightGray,
                    }}></View>
                  {/* website */}
                  <View
                    style={{
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      //paddingVertical:mobileW*2/100,
                      flexDirection: 'row',
                    }}>
                    <View
                      style={{
                        width: (mobileW * 30) / 100,
                        paddingVertical: (mobileH * 2.2) / 100,
                      }}>
                      <Text style={styles.listtxt}>
                        {Lang_chg.Website[config.language]}
                      </Text>
                    </View>
                    <TouchableOpacity
                      activeOpacity={1}
                      onPress={() => {
                        Linking.openURL(
                          this.state.club_profile_arr.website,
                        ).catch(err => alert('Please check url'));
                      }}
                      style={{
                        width: (mobileW * 55) / 100,
                        // paddingTop: mobileW * 2 / 100,
                        // paddingTop:-mobileH*1/100,
                        paddingVertical: (mobileH * 2.2) / 100,
                        flexDirection: 'row',
                        justifyContent: 'flex-end',
                      }}>
                      <Text style={styles.nametxt}>
                        {this.state.club_profile_arr.website}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {/* line */}
                  {/* <View style={styles.line}></View> */}

                  <View style={styles.line}></View>
                  <View></View>
                  {/* Contact */}
                  {(this.state.club_profile_arr.facebook_link != '' ||
                    this.state.club_profile_arr.insta_link != '' ||
                    this.state.club_profile_arr.twitter_link != '') && (
                    <View style={styles.headingView}>
                      <View style={styles.headingtxtView}>
                        <Text style={styles.headingtxt}>
                          {Lang_chg.SocialMedia[config.language]}
                        </Text>
                      </View>
                    </View>
                  )}
                  {/* facebook */}
                  {this.state.club_profile_arr.facebook_link != '' && (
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
                          activeOpacity={1}
                          onPress={() => {
                            Linking.openURL(
                              this.state.club_profile_arr.facebook_link,
                            ).catch(err => alert('Please check url'));
                          }}
                          style={styles.nameTxtView}>
                          <Text style={styles.nametxt}>
                            {this.state.club_profile_arr.facebook_link}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      {/* line */}
                      <View style={styles.line}></View>
                    </>
                  )}
                  {/* Instagram */}
                  {this.state.club_profile_arr.insta_link != '' && (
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
                            Linking.openURL(
                              this.state.club_profile_arr.insta_link,
                            ).catch(err => alert('Please check url'));
                          }}
                          style={styles.nameTxtView}>
                          <Text style={styles.nametxt}>
                            {this.state.club_profile_arr.insta_link}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      {/* line */}
                      <View style={styles.line}></View>
                    </>
                  )}
                  {/* Twitter */}
                  {this.state.club_profile_arr.twitter_link != '' && (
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
                            Linking.openURL(
                              this.state.club_profile_arr.twitter_link,
                            ).catch(err => alert('Please check url'));
                          }}
                          style={styles.nameTxtView}>
                          <Text style={styles.nametxt}>
                            {this.state.club_profile_arr.twitter_link}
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
                <View
                  style={{width: (mobileW * 95) / 100, alignSelf: 'center'}}>
                  {this.state.club_squad != 'NA' ? (
                    <>
                      {this.state.club_squad != 'NA' && (
                        <SectionList
                          sections={this.state.club_squad}
                          renderSectionHeader={({section}) => (
                            <View
                              style={[
                                styles.headingView,
                                {marginBottom: (mobileH * 2) / 100},
                              ]}>
                              <View style={styles.headingtxtView}>
                                <Text style={styles.headingtxt}>
                                  {section.title}
                                </Text>
                              </View>
                            </View>
                          )}
                          renderItem={({item}) => (
                            <View
                              style={{
                                backgroundColor: Colors.whiteColor,
                                paddingVertical: (mobileH * 2) / 100,
                                width: (mobileW * 90) / 100,
                                alignSelf: 'center',
                                borderWidth: 1,
                                borderColor: Colors.placeholder_color,
                                borderRadius: (mobileW * 1) / 100,
                              }}>
                              <TouchableOpacity
                                activeOpacity={0.9}
                                style={{
                                  width: (mobileW * 85) / 100,
                                  flexDirection: 'row',
                                  marginBottom: (mobileW * 1) / 100,
                                  alignSelf: 'center',
                                }}>
                                <View
                                  style={{
                                    width: (mobileW * 12) / 100,
                                    alignSelf: 'center',
                                  }}>
                                  <Image
                                    source={{
                                      uri: config.img_url + item.player_image,
                                    }}
                                    style={{
                                      height: (mobileW * 10) / 100,
                                      width: (mobileW * 10) / 100,
                                      borderRadius: (mobileW * 5) / 100,
                                    }}
                                  />
                                </View>
                                <View
                                  style={{
                                    width: (mobileW * 40) / 100,
                                    alignSelf: 'center',
                                  }}>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 3) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.black_color,
                                    }}>
                                    {item.player_name}
                                  </Text>
                                  <View style={{flexDirection: 'row'}}>
                                    <View style={{width: (mobileW * 4) / 100}}>
                                      <Image
                                        source={{
                                          uri:
                                            config.img_url +
                                            item.player_nationality_image,
                                        }}
                                        style={{
                                          height: (mobileW * 3.3) / 100,
                                          width: (mobileW * 3.3) / 100,
                                          marginTop: (mobileW * 1) / 100,
                                        }}></Image>
                                    </View>
                                    <View style={{width: (mobileW * 15) / 100}}>
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.5) / 100,
                                          fontFamily: Font.FontMedium,
                                          color: Colors.greyColor,
                                          marginTop: (mobileH * 0.5) / 100,
                                        }}>
                                        {item.player_nationality_name}
                                      </Text>
                                    </View>
                                  </View>
                                  <ImageBackground
                                    source={localimag.tshirtRed}
                                    style={{
                                      height: (mobileW * 5) / 100,
                                      width: (mobileW * 5) / 100,
                                      marginTop: (mobileW * 1.3) / 100,
                                    }}>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 1.5) / 100,
                                        fontFamily: Font.FontSemiBold,
                                        color: Colors.DrakPink,
                                        textAlign: 'center',
                                        marginTop: (mobileW * 2) / 100,
                                      }}>
                                      {item.number}
                                    </Text>
                                  </ImageBackground>
                                </View>
                                {item.open_status == 0 && (
                                  <TouchableOpacity
                                    style={{
                                      width: (mobileW * 35) / 100,
                                      marginTop: (mobileW * 1) / 100,
                                      justifyContent: 'center',
                                    }}
                                    onPress={() => {
                                      this.setState({
                                        selected_player_id: item.player_id,
                                        markAsOpenProfileModal: true,
                                      });
                                    }}
                                    activeOpacity={0.7}>
                                    <LinearGradient
                                      style={{
                                        paddingVertical: (mobileH * 0.6) / 100,
                                        borderRadius: (mobileW * 8) / 100,
                                        width: (mobileW * 30) / 100,
                                        alignSelf: 'center',
                                      }}
                                      start={{x: 1, y: 0}}
                                      end={{x: 1, y: 1}}
                                      colors={[
                                        Colors.ButtonGreen,
                                        Colors.ButtonYellow,
                                      ]}>
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.2) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.whiteColor,
                                          textAlign: 'center',
                                        }}>
                                        {
                                          Lang_chg.markAsOpenProfile[
                                            config.language
                                          ]
                                        }
                                      </Text>
                                    </LinearGradient>
                                  </TouchableOpacity>
                                )}
                                {item.open_status == 1 && (
                                  <View style={{width: (mobileW * 30) / 100}}>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        width: (mobileW * 30) / 100,
                                        marginTop: (mobileW * 2) / 100,
                                        justifyContent: 'flex-end',
                                      }}>
                                      <View
                                        style={{
                                          height: (mobileW * 1.5) / 100,
                                          width: (mobileW * 1.5) / 100,
                                          borderRadius: (mobileW * 0.7) / 100,
                                          backgroundColor: Colors.DarkGreen,
                                          marginTop: (mobileW * 1.4) / 100,
                                          marginRight: (mobileW * 1) / 100,
                                        }}></View>
                                      <Text
                                        style={{
                                          fontSize: (mobileW * 2.8) / 100,
                                          fontFamily: Font.FontSemiBold,
                                          color: Colors.DarkGreen,
                                        }}>
                                        Opened
                                      </Text>
                                    </View>
                                  </View>
                                )}
                              </TouchableOpacity>
                            </View>
                          )}
                          keyExtractor={item => item.id}
                          stickySectionHeadersEnabled
                        />
                      )}
                    </>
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
                        {Lang_chg.emptysquad[config.language]}
                      </Text>
                    </View>
                  )}
                </View>
              )}
              {/* open Profile */}
              {this.state.tabId == 2 && (
                <View
                  style={{width: (mobileW * 95) / 100, alignSelf: 'center'}}>
                  {this.state.open_profile != 'NA' ? (
                    <FlatList
                      data={this.state.open_profile}
                      keyExtractor={(item, index) => index.toString()}
                      //horizontal={true}
                      numColumns={3}
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{}}
                      renderItem={({item, index}) => (
                        <TouchableOpacity
                          onPress={() =>
                            this.props.navigation.navigate('T_PlayersDeatil', {
                              player_id: item.player_id,
                              item: 0,
                              project_id: 0,
                            })
                          }
                          activeOpacity={0.8}
                          style={{
                            // elevation: 3,
                            // shadowColor: '#000',
                            // shadowOffset: { width: 0, height: 0 },
                            // shadowOpacity: 0.1,
                            // shadowRadius: 5,
                            width: (mobileW * 31.5) / 100,
                            borderRadius: (mobileW * 2) / 100,

                            // alignSelf:'center',
                            // alignItems: 'center',
                            justifyContent: 'center',

                            //marginRight: mobileW * 1 / 100
                          }}>
                          <View
                            style={{
                              width: (mobileW * 30) / 100,
                              alignItems: 'center',
                              borderWidth: 1,
                              borderColor: Colors.Grey2,
                              borderRadius: (mobileW * 1) / 100,
                              paddingVertical: (mobileH * 3) / 100,
                            }}>
                            <Image
                              source={
                                item.image != null
                                  ? {uri: config.img_url + item.image}
                                  : localimag.userplaceholder
                              }
                              style={{
                                height: (mobileW * 10) / 100,
                                width: (mobileW * 10) / 100,
                                borderRadius: (mobileW * 5) / 100,
                              }}
                            />
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.black_color,
                                marginTop: (mobileH * 0.9) / 100,
                              }}>
                              {item.name}
                            </Text>
                            <Text
                              style={{
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.theme_color,
                              }}>
                              {item.position_name}
                            </Text>
                            <View style={{flexDirection: 'row'}}>
                              <View style={{marginLeft: (mobileW * 1) / 100}}>
                                <Image
                                  source={{
                                    uri:
                                      config.img_url + item.nationality_image,
                                  }}
                                  style={{
                                    height: (mobileW * 3.5) / 100,
                                    width: (mobileW * 3.5) / 100,
                                    marginTop: (mobileW * 1) / 100,
                                  }}></Image>
                              </View>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.5) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.Grey1,
                                  marginTop: (mobileH * 0.5) / 100,
                                }}>
                                {item.nationality_name}
                              </Text>
                            </View>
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
                </View>
              )}
              {/* jobs tab  */}
              {this.state.tabId == 3 && (
                <View
                  style={{width: (mobileW * 100) / 100, alignSelf: 'center'}}>
                  <View
                    style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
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
                      <TouchableOpacity
                        onPress={() => {
                          this.state.subscription_status == 0
                            ? config.subscription_alert(this.props.navigation)
                            : // this.props.navigation.navigate('SignupStep6BuySubscription',{pagenev:1})
                              this.props.navigation.navigate('AddJobs');
                        }}
                        style={{
                          flexDirection: 'row',
                          marginTop: (mobileW * 2) / 100,
                        }}>
                        <View style={{width: (mobileW * 5) / 100}}>
                          <Image
                            source={localimag.AddPhotoPlusIcon}
                            style={{
                              height: (mobileW * 3.4) / 100,
                              width: (mobileW * 3.4) / 100,
                              marginTop: (mobileW * 0.5) / 100,
                            }}></Image>
                        </View>
                        <View style={{}}>
                          <Text
                            style={{
                              fontSize: (mobileW * 3) / 100,
                              fontFamily: Font.FontSemiBold,
                              color: Colors.theme_color,
                            }}>
                            {Lang_chg.addJobs[config.language]}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                    {this.state.jobs_arr != 'NA' ? (
                      // <FlatList
                      //     data={this.state.jobs_arr}
                      //     keyExtractor={(item, index) => index.toString()}
                      //     horizontal={true}
                      //     showsHorizontalScrollIndicator={false}
                      //     contentContainerStyle={{}}
                      //     renderItem={({ item, index }) =>
                      <>
                        {this.state.jobs_arr.map(data => {
                          return (
                            <View
                              style={{
                                width: (mobileW * 100) / 100,
                                alignSelf: 'center',
                              }}>
                              <View
                                style={{
                                  alignSelf: 'center',
                                  width: (mobileW * 90) / 100,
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
                                        width: (mobileW * 45) / 100,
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
                                      {data.NationalityImage != 'NA' && (
                                        <View style={{flexDirection: 'row'}}>
                                          <View
                                            style={{
                                              width: (mobileW * 5) / 100,
                                            }}>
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
                                                marginTop:
                                                  (mobileH * 0.5) / 100,
                                              }}>
                                              {
                                                data.NationalityImage
                                                  .nationality_name
                                              }
                                            </Text>
                                          </View>
                                        </View>
                                      )}
                                    </View>
                                  </View>

                                  {data.from_date != 'NA' &&
                                    data.to_date != 'NA' && (
                                      <View
                                        style={{
                                          width: (mobileW * 70) / 100,
                                          alignSelf: 'center',
                                          flexDirection: 'row',
                                          marginTop: (mobileW * 1) / 100,
                                        }}>
                                        <View
                                          style={{width: (mobileW * 6) / 100}}>
                                          <Image
                                            source={localimag.calanderGray}
                                            style={{
                                              height: (mobileW * 4) / 100,
                                              width: (mobileW * 4) / 100,
                                              marginTop: (mobileW * 1) / 100,
                                            }}></Image>
                                        </View>
                                        <View
                                          style={{width: (mobileW * 60) / 100}}>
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
                                    )}

                                  {data.age != 0 && data.max_age != 0 && (
                                    <View
                                      style={{
                                        width: (mobileW * 70) / 100,
                                        alignSelf: 'center',
                                        flexDirection: 'row',
                                        marginTop: (mobileW * 1) / 100,
                                      }}>
                                      <View
                                        style={{width: (mobileW * 6) / 100}}>
                                        <Image
                                          source={localimag.soccer_playerGray}
                                          style={{
                                            height: (mobileW * 4) / 100,
                                            width: (mobileW * 4) / 100,
                                            marginTop: (mobileW * 1) / 100,
                                          }}></Image>
                                      </View>

                                      <View
                                        style={{width: (mobileW * 60) / 100}}>
                                        <Text
                                          style={{
                                            fontSize: (mobileW * 3) / 100,
                                            fontFamily: Font.FontMedium,
                                            color: Colors.greyColor,
                                            marginTop: (mobileH * 0.5) / 100,
                                          }}>
                                          {`${data.age} Y/O to ${data.max_age} Y/O`}
                                        </Text>
                                      </View>
                                    </View>
                                  )}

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
                                      {data.project_description}{' '}
                                    </Text>
                                  </View>
                                </View>
                              </View>
                              <LinearGradient
                                style={{
                                  paddingVertical: (mobileH * 0.6) / 100,
                                  //borderRadius: mobileW * 8 / 100,
                                  width: (mobileW * 100) / 100,
                                  alignSelf: 'center',
                                  marginTop: (mobileW * 3) / 100,
                                }}
                                start={{x: 1, y: 0}}
                                end={{x: 1, y: 1}}
                                colors={['#EFF5E8', Colors.whiteColor]}>
                                <View
                                  style={{
                                    width: (mobileW * 90) / 100,
                                    alignSelf: 'center',
                                  }}>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 3.5) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.black_color,
                                      textAlign: 'left',
                                      marginTop: (mobileW * 1) / 100,
                                      marginBottom: (mobileW * 1) / 100,
                                    }}>
                                    {
                                      Lang_chg.recomendedPlayers[
                                        config.language
                                      ]
                                    }
                                  </Text>
                                  <View
                                    style={{
                                      width: (mobileW * 90) / 100,
                                      alignSelf: 'center',
                                    }}>
                                    <FlatList
                                      data={data.recommended_player}
                                      keyExtractor={(item, index) =>
                                        index.toString()
                                      }
                                      horizontal={true}
                                      showsHorizontalScrollIndicator={false}
                                      contentContainerStyle={{
                                        marginTop: (mobileH * 1) / 100,
                                      }}
                                      renderItem={({item, index}) => (
                                        <View
                                          style={{
                                            width: (mobileW * 30) / 100,
                                            alignSelf: 'center',
                                          }}>
                                          <TouchableOpacity
                                            // onPress={()=>this.props.navigation.navigate('T_PlayersDeatil',{"player_id":item.user_id,'item':data,'project_id':data.project_id})}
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
                                            style={{
                                              elevation: 3,
                                              shadowColor: '#000',
                                              shadowOffset: {
                                                width: 0,
                                                height: 0,
                                              },
                                              shadowOpacity: 0.1,
                                              shadowRadius: 5,
                                              backgroundColor:
                                                Colors.whiteColor,
                                              width: (mobileW * 28) / 100,
                                              borderRadius: (mobileW * 2) / 100,
                                              alignItems: 'center',
                                              alignSelf: 'center',
                                              paddingVertical:
                                                (mobileW * 5) / 100,
                                              //marginRight: mobileW * 1 / 100,
                                              marginBottom: (mobileW * 2) / 100,
                                            }}>
                                            <View
                                              style={{
                                                width: (mobileW * 25) / 100,
                                                alignItems: 'center',
                                              }}>
                                              <Image
                                                source={{
                                                  uri:
                                                    config.img_url + item.image,
                                                }}
                                                style={{
                                                  height: (mobileW * 10) / 100,
                                                  width: (mobileW * 10) / 100,
                                                  borderRadius:
                                                    (mobileW * 5) / 100,
                                                }}
                                              />
                                              <View
                                                style={{flexDirection: 'row'}}>
                                                <Text
                                                  style={{
                                                    fontSize:
                                                      (mobileW * 2) / 100,
                                                    fontFamily:
                                                      Font.FontSemiBold,
                                                    color: Colors.black_color,
                                                    marginTop:
                                                      (mobileH * 0.9) / 100,
                                                  }}>
                                                  {item.name}
                                                </Text>
                                                <View
                                                  style={{
                                                    width: (mobileW * 4) / 100,
                                                    alignSelf: 'center',
                                                  }}>
                                                  <Image
                                                    source={{
                                                      uri:
                                                        config.img_url +
                                                        item.getNationalityImage
                                                          .nationality_image,
                                                    }}
                                                    style={{
                                                      height:
                                                        (mobileW * 2.5) / 100,
                                                      width:
                                                        (mobileW * 2.5) / 100,
                                                      marginTop:
                                                        (mobileW * 1.8) / 100,
                                                      alignSelf: 'center',
                                                    }}
                                                  />
                                                </View>
                                              </View>
                                              <Text
                                                style={{
                                                  fontSize: (mobileW * 2) / 100,
                                                  fontFamily: Font.FontRegular,
                                                  color: Colors.theme_color,
                                                }}>
                                                {item.getPositionNameByID}
                                              </Text>
                                              <Image
                                                source={{
                                                  uri:
                                                    config.img_url +
                                                    item.getClubImage,
                                                }}
                                                style={{
                                                  height: (mobileW * 4) / 100,
                                                  width: (mobileW * 4) / 100,
                                                  marginTop:
                                                    (mobileW * 1.5) / 100,
                                                  alignSelf: 'center',
                                                }}
                                              />
                                            </View>
                                          </TouchableOpacity>
                                        </View>
                                      )}
                                    />
                                  </View>
                                </View>
                              </LinearGradient>
                              <View
                                style={{
                                  width: (mobileW * 100) / 100,
                                  height: (mobileW * 0.5) / 100,
                                  backgroundColor: Colors.lightGray,
                                  marginTop: (mobileW * 2) / 100,
                                }}></View>
                              {/* line */}
                              {/* <View style={[{marginTop:mobileW*3/100},styles.line]}></View> */}
                            </View>
                          );
                        })}
                      </>
                    ) : (
                      // } />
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
                    {/* <LinearGradient
                                        style={{
                                            paddingVertical: mobileH * 0.6 / 100,
                                            //borderRadius: mobileW * 8 / 100,
                                            width: mobileW * 100 / 100,
                                            alignSelf: 'center',
                                            marginTop: mobileW * 3 / 100
                                        }}
                                        start={{ x: 1, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        colors={['#EFF5E8', Colors.whiteColor,]}
                                    >
                                        <View style={{ width: mobileW * 90 / 100, alignSelf: 'center', }}>
                                            <Text style={{
                                                fontSize: mobileW * 3.5 / 100,
                                                fontFamily: Font.FontSemiBold,
                                                color: Colors.black_color,
                                                textAlign: 'left',
                                                marginTop: mobileW * 1 / 100,
                                                marginBottom: mobileW * 1 / 100,
                                            }}>{Lang_chg.recomendedPlayers[config.language]}
                                            </Text>

                                            <FlatList
                                                data={this.state.recomendedPlayersArr}
                                                keyExtractor={(item, index) => index.toString()}
                                                horizontal={true}
                                                //numColumns={2}
                                                showsHorizontalScrollIndicator={false}
                                                contentContainerStyle={{marginTop:mobileH*1/100}}
                                                renderItem={({ item, index }) =>
                                                    <View style={{ width: mobileW * 30 / 100, alignSelf: 'center' }}>
                                                        <TouchableOpacity onPress={() => this.props.navigation.navigate('T_PlayersDeatil')}
                                                            activeOpacity={0.8}
                                                            style={{
                                                                elevation: 3,
                                                                shadowColor: '#000',
                                                                shadowOffset: { width: 0, height: 0 },
                                                                shadowOpacity: 0.1,
                                                                shadowRadius: 5,
                                                                backgroundColor: Colors.whiteColor,
                                                                width: mobileW * 28 / 100,
                                                                borderRadius: mobileW * 2 / 100,
                                                                alignItems: 'center',
                                                                alignSelf: 'center',
                                                                paddingVertical: mobileW * 5 / 100,
                                                                //marginRight: mobileW * 1 / 100,
                                                                marginBottom: mobileW * 2 / 100,
                                                            }}>
                                                            <View style={{
                                                                width: mobileW * 25 / 100,
                                                                alignItems: 'center',
                                                            }}>
                                                                <Image source={item.Image}
                                                                    style={{
                                                                        height: mobileW * 10 / 100,
                                                                        width: mobileW * 10 / 100,
                                                                        borderRadius: mobileW * 5 / 100,
                                                                    }} />
                                                                <View style={{ flexDirection: 'row' }}>
                                                                    <Text style={{
                                                                        fontSize: mobileW * 2 / 100,
                                                                        fontFamily: Font.FontSemiBold,
                                                                        color: Colors.black_color,
                                                                        marginTop: mobileH * 0.9 / 100
                                                                    }}>{item.Name}</Text>
                                                                    <View style={{ width: mobileW * 4 / 100, alignSelf: 'center' }}>
                                                                        <Image source={localimag.germanflag}
                                                                            style={{
                                                                                height: mobileW * 2.5 / 100,
                                                                                width: mobileW * 2.5 / 100,
                                                                                marginTop: mobileW * 1.8 / 100,
                                                                                alignSelf: 'center'
                                                                            }} />
                                                                    </View>
                                                                </View>
                                                                <Text style={{
                                                                    fontSize: mobileW * 2 / 100,
                                                                    fontFamily: Font.FontRegular,
                                                                    color: Colors.theme_color,
                                                                }}>Goalkeeper
                                                                </Text>
                                                                <Image source={localimag.teamLogo}
                                                                    style={{
                                                                        height: mobileW * 4 / 100,
                                                                        width: mobileW * 4 / 100,
                                                                        marginTop: mobileW * 1.5 / 100,
                                                                        alignSelf: 'center'
                                                                    }} />


                                                            </View>
                                                        </TouchableOpacity>
                                                    </View>
                                                } />
                                        </View>
                                    </LinearGradient> */}
                    {/* line */}
                  </View>
                  {/* <View style={{
                                    width: mobileW * 100 / 100,
                                    height: mobileW * 0.5 / 100,
                                    backgroundColor: Colors.lightGray,
                                    marginTop: mobileW * 2 / 100
                                }}></View> */}
                </View>
              )}
              {/* news/video Tab start */}
              {this.state.tabId == 4 && (
                <View style={{}}>
                  {this.state.news_video != 'NA' ? (
                    // <FlatList data={this.state.newsVideoArr}
                    //     keyExtractor={(item, index) => index.toString()}
                    //     showsVerticalScrollIndicator={false}
                    //     contentContainerStyle={{
                    //         paddingBottom: mobileH * 10 / 100
                    //     }}
                    //     renderItem={({ item, index }) =>
                    //         <View style={{
                    //             width: mobileW * 90 / 100, alignSelf: 'center',
                    //             marginBottom: mobileW * 3 / 100,
                    //             backgroundColor: Colors.whiteColor,
                    //             elevation: 5,
                    //             shadowColor: '#000',
                    //             shadowOffset: { width: 0, height: 1 },
                    //             shadowOpacity: 0.1,
                    //             shadowRadius: 5,
                    //             borderBottomLeftRadius: mobileW * 1 / 100,
                    //             borderBottomRightRadius: mobileW * 1 / 100
                    //             // borderColor: 'red',
                    //             //borderRadius: mobileW * 2 / 100,
                    //             //borderWidth: mobileW * 1 / 100,
                    //         }}>
                    //             <ImageBackground imageStyle={{
                    //                 borderTopLeftRadius: mobileW * 1 / 100,
                    //                 borderTopRightRadius: mobileW * 1 / 100
                    //             }}
                    //                 style={{
                    //                     height: mobileW * 50 / 100,
                    //                     width: mobileW * 90 / 100,
                    //                 }}
                    //                 source={item.img}>
                    //                 <Image style={{
                    //                     height: mobileW * 7 / 100,
                    //                     width: mobileW * 10 / 100,
                    //                     position: 'absolute',
                    //                     bottom: 0,
                    //                 }}
                    //                     source={localimag.playIcon}>
                    //                 </Image>
                    //             </ImageBackground>
                    //             <View style={{ width: mobileW * 85 / 100, alignSelf: 'center' }}>
                    //                 <Text style={{
                    //                     color: Colors.black_color,
                    //                     fontFamily: Font.FontBold,
                    //                     fontSize: mobileW * 4.5 / 100,
                    //                     marginBottom: mobileW * 1 / 100,
                    //                     marginTop: mobileW * 2 / 100,
                    //                 }}>{item.title}</Text>
                    //                 <Text style={{
                    //                     color: Colors.Grey2,
                    //                     fontFamily: Font.FontBold,
                    //                     fontSize: mobileW * 3 / 100,
                    //                 }}>{item.description}</Text>
                    //                 <Text style={{
                    //                     color: Colors.Grey2,
                    //                     fontFamily: Font.FontSemiBold,
                    //                     fontSize: mobileW * 2.5 / 100,
                    //                     paddingVertical: mobileW * 2 / 100,
                    //                 }}>{item.time}</Text>
                    //             </View>

                    //         </View>
                    //     }></FlatList>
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
                                ? this.props.navigation.navigate('ViewImage', {
                                    image: item.photo_video,
                                  })
                                : this.props.navigation.navigate('Video_play', {
                                    thumbnail_img: item.image_thum,
                                    video: item.photo_video,
                                  });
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
                </View>
              )}
            </ScrollView>
          </SafeAreaView>
        )}
      </View>
    );
  }
}

export default T_Profile;

const styles = StyleSheet.create({
  line: {
    width: (mobileW * 100) / 100,
    height: (mobileW * 0.5) / 100,
    backgroundColor: Colors.lightGray,
    marginBottom: (mobileH * 2) / 100,
  },
  listtxt: {
    color: Colors.Grey2,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 3.3) / 100,
  },
  listTxtView: {
    width: (mobileW * 30) / 100,
    paddingTop: (mobileW * 1.1) / 100,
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
    fontSize: (mobileW * 4.2) / 100,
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
    backgroundColor: Colors.new_color,
    marginBottom: (mobileW * 3) / 100,
    flexDirection: 'row',
    marginTop: (mobileH * 1) / 100,
    justifyContent: 'center',
  },

  Nametxt: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  taskItem: {
    padding: 10,
    marginVertical: 15,
    fontSize: 16,
  },
  taskTitle: {
    backgroundColor: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    padding: 10,
    elevation: 4,
    margin: 10,
    marginBottom: 0,
    borderRadius: 10,
  },
});
