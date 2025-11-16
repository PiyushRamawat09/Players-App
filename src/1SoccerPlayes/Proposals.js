import React, {Component} from 'react';
import {
  Text,
  RefreshControl,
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
import Footer from '../Provider/Footer';
import LinearGradient from 'react-native-linear-gradient';
import HideWithKeyboard from 'react-native-hide-with-keyboard';
import {firebaseprovider} from '../Provider/FirebaseProvider';

export default class Proposals extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      Tab: 0,
      proposal_by_club: '',
      proposal_by_club: '',
      proposal_by_me: '',
      proposal_by_me1: '',
      proposal_by_recruiter: '',
      proposal_by_recruiter1: '',
    };

    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }
  async componentDidMount() {
    //    firebaseprovider.firebaseUserGetInboxCount();
    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        consolepro.consolelog('818181818181');
        this.getClubs(1);
      },
    );
    this.getClubs(0);
  }

  getClubs = async page => {
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    // if(result != null){
    //     user_id_get=result
    //     this.setState({user_id:result})

    let url = config.baseURL + 'get_all_proposal.php?user_id=' + result;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({refresh: false});

          var data = obj.club_proposal_arr;
          if (data != 'NA') {
            this.setState({proposal_by_club: data, proposal_by_club1: data});
          } else {
            this.setState({proposal_by_club: 'NA', proposal_by_club1: 'NA'});
          }
          var data1 = obj.proposal_by_me_arr;
          if (data1 != 'NA') {
            this.setState({proposal_by_me: data1, proposal_by_me1: data1});
          } else {
            this.setState({proposal_by_me: 'NA', proposal_by_me1: 'NA'});
          }
          var data2 = obj.recruiter_proposal_arr;
          if (data2 != 'NA') {
            this.setState({
              proposal_by_recruiter: data2,
              proposal_by_recruiter1: data2,
            });
          } else {
            this.setState({
              proposal_by_recruiter: 'NA',
              proposal_by_recruiter1: 'NA',
            });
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

  _onRefresh = async () => {
    setTimeout(() => {
      this.getClubs(1);
    }, 500);
  };

  //---------back handler funtion-------------//

  handleBackPress = () => {
    return true;
  };

  _onRefresh = async () => {
    localStorage.removeItem('playerClubFilter');
    this.setState({refresh: true});
    this.setState({search_name: ''});
    setTimeout(() => {
      this.getClubs(1);
    }, 500);
  };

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
            flexDirection: 'row',
            alignItems: 'center',
            width: mobileW,
          }}>
          {/* =================view=========== */}
          <View
            style={{
              width: (mobileW * 15) / 100,
            }}></View>
          {/* ===========================for text ============== */}
          <View
            style={{
              width: (mobileW * 70) / 100,
            }}>
            <Text
              style={{
                fontSize: (mobileW * 5) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.whiteColor,
                textAlign: 'center',
              }}>
              {Lang_chg.Proposals[config.language]}
            </Text>
          </View>
          {/* =====================for icon */}
          <View
            style={{
              width: (mobileW * 15) / 100,
            }}>
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('Inbox')}
              activeOpacity={0.7}>
              <Image
                source={
                  global.count_inbox == 0
                    ? localimag.chat_deactive
                    : localimag.Group2755
                }
                resizeMode="contain"
                style={{
                  width: (mobileW * 7) / 100,
                  height: (mobileW * 7) / 100,
                  alignSelf: 'center',
                }}></Image>
            </TouchableOpacity>
          </View>
        </View>

        {/* ===================header end=============== */}

        <View
          style={{
            alignItems: 'center',
            borderTopRightRadius: (mobileW * 4) / 100,
            borderTopLeftRadius: (mobileW * 4) / 100,
            backgroundColor: Colors.whiteColor,
            height: mobileH,
          }}>
          {/* ----------------------for tab view--------------------------- */}
          <View style={styles.Maintab}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                this.setState({Tab: 0});
              }}
              style={{
                width: '33.5%',
                alignSelf: 'center',
                paddingHorizontal: (mobileW * 0.5) / 100,
              }}>
              {this.state.Tab == 0 ? (
                <View style={styles.Active_View}>
                  <Text
                    style={{
                      marginTop: (mobileH * 1.8) / 100,
                      fontSize: (mobileW * 3.7) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.Proposals_By[config.language]}
                  </Text>
                </View>
              ) : (
                <View style={styles.Deactive_View}>
                  <Text
                    style={{
                      marginTop: (mobileH * 1.8) / 100,
                      fontSize: (mobileW * 3.7) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.Proposals_By[config.language]}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.08}
              onPress={() => {
                this.setState({Tab: 1});
              }}
              style={{
                width: '33.5%',
                alignSelf: 'center',
                paddingHorizontal: (mobileW * 0.5) / 100,
              }}>
              {this.state.Tab == 1 ? (
                <View style={styles.Active_View}>
                  <Text
                    style={{
                      marginTop: (mobileH * 1.8) / 100,
                      fontSize: (mobileW * 3.7) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.Proposals_byme[config.language]}
                  </Text>
                </View>
              ) : (
                <View style={styles.Deactive_View}>
                  <Text
                    style={{
                      marginTop: (mobileH * 1.8) / 100,
                      fontSize: (mobileW * 3.7) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.Proposals_byme[config.language]}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.08}
              onPress={() => {
                this.setState({Tab: 2});
              }}
              style={{
                width: '33.5%',
                alignSelf: 'center',
                paddingHorizontal: (mobileW * 0.5) / 100,
              }}>
              {this.state.Tab == 2 ? (
                <View style={styles.Active_View}>
                  {/* <LinearGradient
                                        colors={[Colors.light_greencolor, Colors.purple_color]}
                                        start={{ x: 1, y: 1 }} end={{ x: 0, y: 1 }}
                                        style={{
                                            width: '100%', alignSelf: 'center',
                                            alignItems: 'center',
                                            borderRadius: mobileW * 1 / 100,
                                            borderBottomColor: Colors.whiteColor,
                                            borderBottomWidth: 4,
                                            paddingVertical: mobileW * 2 / 100

                                        }}> */}
                  <Text
                    style={{
                      marginTop: (mobileH * 1.8) / 100,
                      fontSize: (mobileW * 3.7) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.Proposals_by_recuiters[config.language]}
                  </Text>
                  {/* </LinearGradient> */}
                </View>
              ) : (
                <View style={styles.Deactive_View}>
                  <Text
                    style={{
                      marginTop: (mobileH * 1.8) / 100,
                      fontSize: (mobileW * 3.7) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.Proposals_by_recuiters[config.language]}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          {/* <View style={{bottom:mobileH*0.6/100, width:mobileW, borderBottomWidth:2, alignSelf:'center', borderColor:Colors.border_tab,}}>

</View> */}
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: mobileW,
              paddingBottom: (mobileH * 30) / 100,
            }}
            keyboardShouldPersistTaps="handled">
            {/* ======================for tab 0================= */}
            {this.state.Tab == 0 && (
              <>
                {this.state.proposal_by_club != 'NA' ? (
                  <FlatList
                    data={this.state.proposal_by_club}
                    // horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{
                      paddingBottom: (mobileH * 5) / 100,
                    }}
                    renderItem={({item, index}) => (
                      //    item.project_id==0 &&
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() =>
                          this.props.navigation.navigate(
                            'ProposalBy_TeamClub',
                            {
                              proposal_id: item.proposal_id,
                              club_id: item.club_id,
                            },
                          )
                        }>
                        <LinearGradient
                          style={styles.ProposalView}
                          start={{x: 1, y: 0}}
                          end={{x: 1, y: 1}}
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
                              }}>
                              <View style={{width: (mobileW * 12) / 100}}>
                                <Image
                                  style={{
                                    width: (mobileW * 9) / 100,
                                    height: (mobileW * 9) / 100,
                                  }}
                                  resizeMode="contain"
                                  source={{
                                    uri: config.img_url + item.club_image,
                                  }}></Image>
                              </View>
                              <View>
                                <Text style={styles.Nametxt}>
                                  {item.club_name}
                                </Text>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.Greentxt,
                                  }}>
                                  {item.position_name}
                                </Text>
                              </View>
                            </View>

                            {/* -----------flag----------- */}
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}>
                              <TouchableOpacity
                                activeOpacity={0.7}
                                // onPress={() => { this.props.navigation.navigate('Notifications') }}
                              >
                                <Image
                                  style={{
                                    height: (mobileW * 4.8) / 100,
                                    width: (mobileW * 4.8) / 100,
                                  }}
                                  resizeMode="contain"
                                  source={{
                                    uri:
                                      config.img_url + item.nationality_image,
                                  }}></Image>
                              </TouchableOpacity>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.9) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.black_color,
                                  marginLeft: (mobileW * 1) / 100,
                                }}>
                                {item.nationality_name}
                              </Text>
                            </View>
                          </View>
                          {/* ----------------------- */}
                          <View
                            style={{
                              width: (mobileW * 85) / 100,
                              marginLeft: (mobileW * 3) / 100,
                            }}>
                            <Text
                              numberOfLines={2}
                              style={[
                                styles.Emailtxt,
                                {marginLeft: (mobileW * 0.8) / 100},
                              ]}>
                              {item.note}
                            </Text>
                          </View>
                          {/* ----------button id 0---------- */}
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
                                      paddingHorizontal: (mobileW * 2.8) / 100,
                                      paddingVertical: (mobileH * 0.5) / 100,
                                      alignSelf: 'center',
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                      borderRadius: (mobileW * 8) / 100,
                                    }}
                                    start={{x: 1, y: 0}}
                                    end={{x: 1, y: 1}}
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
                                    {proposal_arr: item},
                                  )
                                }>
                                <LinearGradient
                                  style={styles.LinearButton}
                                  start={{x: 1, y: 0}}
                                  end={{x: 1, y: 1}}
                                  colors={[
                                    Colors.ButtonGreen,
                                    Colors.ButtonYellow,
                                  ]}>
                                  <Text style={styles.Buttontxt}>
                                    {Lang_chg.OpenToNigotiate[config.language]}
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
                      marginTop: (mobileH * 15) / 100,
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
              </>
            )}
            {/* =================for tab1===== */}
            {this.state.Tab == 1 && (
              <>
                {this.state.proposal_by_me != 'NA' ? (
                  <FlatList
                    data={this.state.proposal_by_me}
                    // horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{
                      paddingBottom: (mobileH * 5) / 100,
                    }}
                    renderItem={({item, index}) => (
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() =>
                          this.props.navigation.navigate('Proposal_By_Me', {
                            proposal_id: item.proposal_id,
                            club_id: item.club_id,
                          })
                        }

                        // onPress={() => this.props.navigation.navigate('ProposalDetails')}
                      >
                        <LinearGradient
                          style={styles.ProposalView}
                          start={{x: 1, y: 0}}
                          end={{x: 1, y: 1}}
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
                              }}>
                              <View style={{width: (mobileW * 16) / 100}}>
                                <Image
                                  style={{
                                    width: (mobileW * 13) / 100,
                                    height: (mobileW * 13) / 100,
                                  }}
                                  resizeMode="contain"
                                  source={{
                                    uri: config.img_url + item.club_image,
                                  }}></Image>
                              </View>
                              <View>
                                <Text style={styles.Nametxt}>
                                  {item.club_name}
                                </Text>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 2.8) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.black_color,
                                  }}>
                                  {Lang_chg.foundedin[config.language]}{' '}
                                  {item.club_founded_years}
                                </Text>
                              </View>
                            </View>

                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}>
                              <TouchableOpacity
                                activeOpacity={0.7}
                                // onPress={() => { this.props.navigation.navigate('Notifications') }}
                              >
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
                              </TouchableOpacity>
                              <Text
                                style={{
                                  fontSize: (mobileW * 2.9) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: Colors.black_color,
                                  marginLeft: (mobileW * 1) / 100,
                                }}>
                                {item.nationality_name}
                              </Text>
                            </View>
                          </View>
                          {/* ----------------------- */}
                          <View
                            style={{
                              width: (mobileW * 83) / 100,
                              alignSelf: 'center',
                              marginTop: (mobileH * 0.6) / 100,
                            }}>
                            <Text
                              style={{
                                fontSize: (mobileW * 3.2) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.Greentxt,
                              }}>
                              {item.position_name}
                            </Text>
                            {item.project_id != 0 && (
                              <>
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    // justifyContent: 'space-between',
                                    alignItems: 'center',
                                    width: (mobileW * 83) / 100,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}>
                                  {/* <TouchableOpacity
                                            activeOpacity={0.7}
                                        // onPress={() => { this.props.navigation.navigate('Notifications') }}
                                        > */}
                                  <Image
                                    style={{
                                      height: (mobileW * 3.5) / 100,
                                      width: (mobileW * 3.5) / 100,
                                    }}
                                    resizeMode="contain"
                                    source={localimag.calanderGray}></Image>
                                  {/* </TouchableOpacity> */}
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.9) / 100,
                                      fontFamily: Font.FontMedium,
                                      color: Colors.Grey1,
                                      marginLeft: (mobileW * 1) / 100,
                                    }}>
                                    {item.contract_period_from_date_get} to{' '}
                                    {item.contract_period_to_date_get}
                                  </Text>
                                </View>
                                {/* ==================user view============= */}
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    width: (mobileW * 15) / 100,
                                    marginTop: (mobileH * 0.5) / 100,
                                  }}>
                                  <TouchableOpacity
                                    activeOpacity={0.7}
                                    // onPress={() => { this.props.navigation.navigate('Notifications') }}
                                  >
                                    <Image
                                      style={{
                                        height: (mobileW * 4) / 100,
                                        width: (mobileW * 4) / 100,
                                      }}
                                      resizeMode="contain"
                                      source={
                                        localimag.soccer_playerGray
                                      }></Image>
                                  </TouchableOpacity>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.9) / 100,
                                      fontFamily: Font.FontMedium,
                                      color: Colors.Grey1,
                                      marginLeft: (mobileW * 1) / 100,
                                    }}>
                                    {item.age}
                                    {'Y/O'}
                                  </Text>
                                </View>
                              </>
                            )}

                            <Text
                              numberOfLines={2}
                              style={[
                                styles.Emailtxt,
                                {marginTop: (mobileH * 0.5) / 100},
                              ]}>
                              {item.note}
                            </Text>
                          </View>
                          {/* ----------button id 0---------- */}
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
                                      paddingHorizontal: (mobileW * 2.8) / 100,
                                      paddingVertical: (mobileH * 0.5) / 100,
                                      alignSelf: 'center',
                                      justifyContent: 'center',

                                      alignItems: 'center',
                                      borderRadius: (mobileW * 8) / 100,
                                    }}
                                    start={{x: 1, y: 0}}
                                    end={{x: 1, y: 1}}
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
                      marginTop: (mobileH * 15) / 100,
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
              </>
            )}
            {/* ================for tab 2============== */}
            {this.state.Tab == 2 && (
              <>
                {this.state.proposal_by_recruiter != 'NA' ? (
                  //    <FlatList
                  //    data={this.state.proposal_by_recruiter}
                  //    // horizontal={true}
                  //    showsHorizontalScrollIndicator={false}
                  //    contentContainerStyle={{ paddingBottom: mobileH * 5 / 100 }}
                  //    renderItem={({ item, index }) =>
                  <View>
                    <>
                      {this.state.proposal_by_recruiter.map(data => {
                        return (
                          <TouchableOpacity
                            activeOpacity={0.8}
                            //    onPress={() => this.props.navigation.navigate('ProposalDetails')}
                            onPress={() =>
                              this.props.navigation.navigate(
                                'ProposalDetails',
                                {
                                  proposal_id: 0,
                                  project_id: data.project_id,
                                  proposal_type: 2,
                                },
                              )
                            }>
                            <LinearGradient
                              style={styles.ProposalView}
                              start={{x: 1, y: 0}}
                              end={{x: 1, y: 1}}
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
                                    // backgroundColor:'red',
                                    // marginTop: mobileH * 1.5 / 100,
                                  }}>
                                  <View
                                    style={{
                                      width: (mobileW * 11) / 100,
                                      // backgroundColor:'red',
                                      //  alignItems:'center'
                                    }}>
                                    <Image
                                      style={{
                                        width: (mobileW * 8) / 100,
                                        height: (mobileW * 8) / 100,
                                        borderRadius: (mobileW * 15) / 100,
                                        // backgroundColor:'red'
                                      }}
                                      resizeMode="cover"
                                      source={
                                        data.recruiter_image != null
                                          ? {
                                              uri:
                                                config.img_url +
                                                data.recruiter_image,
                                            }
                                          : localimag.userplaceholder
                                      }></Image>
                                  </View>
                                  <View>
                                    <Text style={styles.Nametxt}>
                                      {data.recruiter_name}
                                    </Text>
                                    <Text
                                      style={{
                                        fontSize: (mobileW * 3) / 100,
                                        fontFamily: Font.FontMedium,
                                        color: Colors.black_color,
                                      }}>
                                      {'Recruiter'}
                                    </Text>
                                  </View>
                                </View>
                              </View>
                              {/* ----------------------- */}
                              <View
                                style={{
                                  width: (mobileW * 83) / 100,
                                  alignSelf: 'center',
                                  marginTop: (mobileH * 1) / 100,
                                }}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3.5) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.Greentxt,
                                  }}>
                                  {data.position_name}
                                </Text>
                                {data.project_description != '' && (
                                  <Text
                                    numberOfLines={2}
                                    style={{
                                      marginTop: (mobileH * 1) / 100,
                                      fontSize: (mobileW * 2.8) / 100,
                                      fontFamily: Font.FontMedium,
                                      color: Colors.Grey1,
                                    }}>
                                    {data.project_description}
                                  </Text>
                                )}
                              </View>
                              {/* ========================for border view======= */}
                              <View
                                style={{
                                  width: (mobileW * 85) / 100,
                                  alignSelf: 'center',
                                  borderBottomWidth: 1,
                                  borderBottomColor: Colors.lightGray,
                                  marginTop: (mobileW * 3) / 100,
                                }}></View>
                              {/* ===========================for team/club============== */}
                              <View
                                style={{
                                  width: (mobileW * 83) / 100,
                                  alignSelf: 'center',
                                  marginTop: (mobileW * 3) / 100,
                                }}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3.3) / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.black_color,
                                  }}>
                                  {'Team/Club'}
                                </Text>
                              </View>
                              {/* =======================for image and view============ */}
                              <View
                                style={{
                                  flexDirection: 'row',
                                  width: (mobileW * 85) / 100,
                                  alignSelf: 'center',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  marginTop: (mobileH * 2) / 100,
                                }}>
                                <View
                                  style={{
                                    width: (mobileW * 50) / 100,
                                    alignSelf: 'center',
                                  }}>
                                  {/* {this.state.project_arr.map((data) => {
                          return ( */}
                                  <FlatList
                                    data={data.player_image}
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
                                                +{data.count}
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
                                </View>
                              </View>
                            </LinearGradient>
                          </TouchableOpacity>
                        );
                      })}
                    </>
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
                      {Lang_chg.emptypraposal[config.language]}
                    </Text>
                  </View>
                )}
              </>
            )}
          </KeyboardAwareScrollView>
        </View>
        {/* ============================Footer ====================== */}
        <Footer
          activepage="Proposals"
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
  Active_View: {
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
    //   marginTop: mobileH * 0.7 / 100,
    borderBottomColor: Colors.greentabbottom,
    borderBottomWidth: 4,
    paddingVertical: (mobileH * 1) / 100,
  },
  Deactive_View: {
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
    // marginTop: mobileH * 0.7 / 100,
    // borderBottomColor: Colors.border_tab,
    // borderBottomWidth: 1,
    paddingVertical: (mobileH * 1) / 100,
  },
  Active_txt: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.mediumFont,
    color: Colors.whiteColor,
  },
  Deactive_txt: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.mediumFont,
    color: Colors.black,
  },
  Maintab: {
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: (mobileW * 1) / 100,
    //  backgroundColor: Colors.redColor,
    //  paddingVertical:mobileH*0.5/100,
    borderBottomColor: Colors.border_tab,
    borderBottomWidth: 2,
    //  marginTop:mobileH*1/100,
    borderTopLeftRadius: (mobileW * 4.5) / 100,
    borderTopRightRadius: (mobileW * 4.5) / 100,
    marginBottom: (mobileH * 0.2) / 100,
    // shadowColor: "#000000", marginTop: mobileH * 8 / 100,
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.17, shadowRadius: 3.05, elevation: 4
  },
  linearGradient1: {
    marginTop: (mobileH * 1) / 100,
    height: (mobileH * 9) / 100,
    width: (mobileW * 100) / 100,
    // borderTopLeftRadius: mobileW*4.5/100, // <-- Outer Border Radius
    // borderTopRightRadius: mobileW*4.5/100, // <-- Outer Border Radius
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
  },
  HeaderText: {
    fontSize: (mobileW * 4.2) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3.4) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontSemiBold,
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
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 42) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: 'center',
  },
  Nametxt: {
    fontSize: (mobileW * 3.8) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    // marginTop: mobileH * 0.9 / 100
  },
  Emailtxt: {
    fontSize: (mobileW * 2.8) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.Grey1,
    marginTop: (mobileH * 0.6) / 100,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 2.3) / 100,
    paddingVertical: (mobileH * 0.7) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 2.8) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
    textAlign: 'center',
  },
  ProposalView: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 2) / 100,
    // borderColor:Colors.whiteColor,
    borderWidth: 1,
    borderColor: Colors.lightGreen1,
    backgroundColor: Colors.whiteColor,
    // alignItems: 'center',
    alignSelf: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileH * 2.5) / 100,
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
