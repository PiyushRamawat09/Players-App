import React, {Component} from 'react';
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

import DocumentPicker, {
  DirectoryPickerResponse,
  DocumentPickerResponse,
  isInProgress,
  types,
} from 'react-native-document-picker';
import {Linking} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob';
import DatePicker from 'react-native-date-picker';
const month = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

import RBSheet from 'react-native-raw-bottom-sheet';
global.date_1 = new Date();
global.callStatus = 0;

export default class ProposalDetails extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      project_id: this.props.route.params.project_id,
      proposal_id: this.props.route.params.proposal_id,
      proposal_type: this.props.route.params.proposal_type,
      status: 0,
      openToNegotiationModal: false,
      call_status: 0,
      openToNegoStatus: false,
      club_arr: 'NA',
      project_description: '',
      position_name: '',
      club_id: '',
    };
  }
  componentDidMount() {
    consolepro.consolelog('tabStatus', this.state.tabStatus);
    this.setState({call_status: callStatus});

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
        this.setState({call_status: callStatus});
        this.getproposalbyTeam(1);
      },
    );
    this.getproposalbyTeam(0);
  }
  getproposalbyTeam = async page => {
    let {proposal_id, project_id} = this.state;
    consolepro.consolelog({proposal_id, project_id});
    let result = await localStorage.getItemObject('user_arr');
    consolepro.consolelog('result', result);
    let user_id_get = '';
    if (result != null) {
      user_id_get = result.user_id;
      this.setState({
        user_id: result.user_id,
        club_img: result.image,
      });
    }
    // let url = config.baseURL + "club_proposal_by_me_view_details.php?user_id=" + user_id_get+'&proposal_id='+proposal_id;
    let url =
      config.baseURL +
      'player_get_recruiter_proposal_detail.php?user_id=' +
      user_id_get +
      '&project_id=' +
      project_id;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({refresh: false});

          var data1 = obj.proposal_arr;
          let count = 0;
          if (data1 != 'NA') {
            this.setState({club_arr: data1});
          }
          var data = obj.project_arr;
          if (data != 'NA') {
            this.setState({
              project_description: data.project_description,
              position_name: data.position_name,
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
  meeting_request = proposal_id => {
    var data = new FormData();
    data.append('user_id', this.state.user_id);
    //   data.append('player_id',club_id )
    data.append('proposal_id', proposal_id);

    let url = config.baseURL + 'player_request_for_meeting.php';

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);

    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('obj', obj);

        if (obj.success == 'true') {
          this.getproposalbyTeam(1);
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
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.theme_color,
        }}>
        {/* open to negotiation modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.openToNegotiationModal}
          onRequestClose={() => {
            this.setState({openToNegotiationModal: false});
          }}>
          <View style={{flex: 1, backgroundColor: Colors.theme_color}}>
            <SafeAreaView
              style={{flex: 1, backgroundColor: Colors.theme_color}}
            />
            <StatusBar
              barStyle="dark-content"
              backgroundColor={Colors.theme_color}
              hidden={false}
              translucent={false}
              networkActivityIndicatorVisible={true}
            />
            <View
              style={{
                backgroundColor: Colors.theme_color,
                height: (mobileH * 9) / 100,
                flexDirection: 'row',
                alignItems: 'center',
                width: mobileW,
              }}>
              <TouchableOpacity
                style={{
                  width: (mobileW * 14) / 100,
                  height: (mobileW * 9) / 100,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: (mobileW * 4.5) / 100,
                }}
                onPress={() => this.props.navigation.goBack()}>
                <Image
                  resizeMode="contain"
                  style={{
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                  }}
                  source={localimag.back}></Image>
              </TouchableOpacity>
            </View>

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
                contentContainerStyle={{paddingBottom: (mobileH * 40) / 100}}
                keyboardShouldPersistTaps="handled">
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginTop: (mobileW * 1) / 100,
                    borderTopLeftRadius: (mobileW * 18) / 100,
                    // bottom: 35,
                  }}>
                  {/* ----------contract period---------- */}
                  <Text
                    style={{
                      fontSize: (mobileW * 3.4) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.lightBlck,
                      marginTop: (mobileW * 6) / 100,
                    }}>
                    {Lang_chg.Contract_Period[config.language]}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: (mobileW * 2) / 100,
                    }}>
                    <View
                      style={{
                        width: (mobileW * 42) / 100,
                      }}>
                      <View style={styles.ViewText1}>
                        <View style={{width: '6%'}}>
                          <Image
                            style={styles.image}
                            source={localimag.CalenderIcon}></Image>
                        </View>
                        <Text
                          style={[
                            styles.TextInputStyle,
                            {
                              width: (mobileW * 36) / 100,
                              color: Colors.GreyPlaceholder,
                            },
                          ]}>
                          {Lang_chg.FromDate[config.language]}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.BottomLine,
                          {width: (mobileW * 42) / 100},
                        ]}></View>
                    </View>

                    <View
                      style={{
                        width: (mobileW * 42) / 100,
                      }}>
                      <View style={styles.ViewText1}>
                        <View style={{width: '6%'}}>
                          <Image
                            style={styles.image}
                            source={localimag.CalenderIcon}></Image>
                        </View>
                        <Text
                          style={[
                            styles.TextInputStyle,
                            {
                              width: (mobileW * 36) / 100,
                              color: Colors.GreyPlaceholder,
                            },
                          ]}>
                          {Lang_chg.ToDate[config.language]}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.BottomLine,
                          {width: (mobileW * 42) / 100},
                        ]}></View>
                    </View>
                  </View>

                  {/* ----------Transfer owner---------- */}
                  <View
                    style={{
                      flexDirection: 'row',
                      marginTop: (mobileW * 6) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.4) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.lightBlck,
                      }}>
                      {Lang_chg.TransferOwner[config.language]}
                    </Text>
                    <View style={{width: (mobileW * 8) / 100}}>
                      <Image
                        style={{
                          width: (mobileW * 3.3) / 100,
                          height: (mobileW * 3.3) / 100,
                          resizeMode: 'contain',
                          marginTop: (mobileW * 1) / 100,
                          alignSelf: 'center',
                        }}
                        source={localimag.AddPhotoPlusIcon}></Image>
                    </View>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 90) / 100,
                      //padding: mobileW * 0.2 / 100,
                    }}>
                    <View
                      style={{width: '6%', marginTop: (mobileW * 4.5) / 100}}>
                      <Image
                        style={{
                          width: (mobileW * 3) / 100,
                          height: (mobileW * 3) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.percentageIcon}></Image>
                    </View>
                    <TextInput
                      style={{
                        width: (mobileW * 77) / 100,
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 3.3) / 100,
                      }}
                      ref={input => {
                        this.textinput = input;
                      }}
                      onChangeText={txt => {
                        this.setState({dob: txt});
                      }}
                      maxLength={100}
                      keyboardType={'default'}
                      returnKeyLabel="done"
                      returnKeyType="done"
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={Lang_chg.enter_Percentage[config.language]}
                    />
                  </View>
                  <View style={styles.BottomLine}></View>
                  {/* ----------Notes---------- */}
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      borderRadius: 7,
                      flexDirection: 'row',
                      marginTop: (mobileW * 4) / 100,
                    }}>
                    <View
                      style={{width: '5%', marginTop: (mobileH * 1.5) / 100}}>
                      <Image
                        style={{
                          width: (mobileW * 4) / 100,
                          height: (mobileW * 4) / 100,
                          resizeMode: 'contain',
                        }}
                        source={localimag.NotePen}></Image>
                    </View>
                    <TextInput
                      style={{
                        width: (mobileW * 80) / 100,
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontMedium,
                        marginLeft: (mobileW * 1.5) / 100,
                        height: 100,
                        textAlignVertical: 'top',
                        color: Colors.black_color,
                      }}
                      multiline={true}
                      maxLength={250}
                      placeholderTextColor={Colors.GreyPlaceholder}
                      placeholder={Lang_chg.Note[config.language]}
                      keyboardType="default"
                      returnKeyLabel="done"
                      returnKeyType="done"
                      ref={input => {
                        this.mobilefield = input;
                      }}
                      onSubmitEditing={() => {
                        Keyboard.dismiss();
                      }}
                      onFocus={() => {
                        this.setState({errorno: 0, activeinput: 1});
                      }}
                      onChangeText={txt => {
                        this.setState({message: txt});
                      }}
                    />
                  </View>
                  <View style={styles.BottomLine}></View>

                  {/* ----------button---------- */}
                  <View
                    style={{
                      alignItems: 'center',
                      alignSelf: 'center',
                      marginTop: (mobileH * 8) / 100,
                    }}>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => {
                        this.setState({
                          openToNegotiationModal: false,
                          openToNegoStatus: true,
                        });
                      }}>
                      <LinearGradient
                        style={styles.LinearButton}
                        start={{x: 1, y: 0}}
                        end={{x: 1, y: 1}}
                        colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                        <Text style={styles.Buttontxt}>
                          {Lang_chg.Send[config.language]}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              </KeyboardAwareScrollView>
            </View>
          </View>
        </Modal>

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
              flexDirection: 'row',
              alignItems: 'center',
              width: mobileW,
            }}>
            <TouchableOpacity
              style={{
                width: (mobileW * 14) / 100,
                height: (mobileW * 9) / 100,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: (mobileW * 4.5) / 100,
              }}
              onPress={() => this.props.navigation.goBack()}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                }}
                source={localimag.back}></Image>
            </TouchableOpacity>
            <View
              style={{
                width: (mobileW * 74) / 100,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.whiteColor,
                }}>
                {Lang_chg.Details[config.language]}
              </Text>
            </View>
          </View>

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
                flexGrow: 1,
                paddingBottom: (mobileH * 30) / 100,
              }}
              keyboardShouldPersistTaps="handled">
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  marginTop: (mobileW * 3) / 100,
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.theme_color,
                    marginTop: (mobileW * 1) / 100,
                  }}>
                  {this.state.position_name}
                </Text>
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    marginTop: (mobileH * 1) / 100,
                    lineHeight: (mobileW * 4.5) / 100,
                    fontSize: (mobileW * 3.3) / 100,
                    color: Colors.Grey1,
                  }}>
                  {this.state.project_description}
                </Text>
              </View>

              <View
                style={{
                  width: (mobileW * 100) / 100,
                  height: (mobileW * 0.5) / 100,
                  backgroundColor: Colors.lightGray,
                  marginTop: (mobileW * 3) / 100,
                  alignSelf: 'center',
                }}></View>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  marginTop: (mobileW * 2) / 100,
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 3.6) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.black_color,
                  }}>
                  {Lang_chg.TeamClub[config.language]}
                </Text>
              </View>

              {this.state.club_arr != 'NA' ? (
                <FlatList
                  data={this.state.club_arr}
                  contentContainerStyle={{marginTop: (mobileW * 3) / 100}}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item, index}) => (
                    //    item.proposal_type==1 &&
                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPress={() => {
                        item.proposal_status != 0 &&
                          this.props.navigation.navigate('P_submit_details', {
                            proposal_id: item.proposal_id,
                            other_user_id: item.club_id,
                          });
                      }}>
                      <LinearGradient
                        colors={['#E9F2DF', Colors.whiteColor]}
                        start={{x: 0, y: 0}}
                        end={{x: 0, y: 1}}
                        style={{
                          backgroundColor: Colors.whiteColor,
                          paddingVertical: (mobileH * 2) / 100,
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          marginTop: (mobileH * 1) / 100,
                          borderWidth: 1,
                          borderColor: Colors.lightGreen1,
                          borderRadius: (mobileW * 1.5) / 100,
                        }}>
                        <View
                          style={{
                            width: (mobileW * 84) / 100,
                            flexDirection: 'row',
                            marginBottom: (mobileW * 1) / 100,
                            alignSelf: 'center',
                          }}>
                          <View
                            style={{
                              width: (mobileW * 14) / 100,
                              alignSelf: 'center',
                            }}>
                            <Image
                              source={{uri: config.img_url + item.club_image}}
                              style={{
                                height: (mobileW * 12) / 100,
                                width: (mobileW * 12) / 100,
                                borderRadius: (mobileW * 6) / 100,
                              }}
                            />
                          </View>
                          <View
                            style={{
                              width: (mobileW * 35) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              style={{
                                fontSize: (mobileW * 3.3) / 100,
                                fontFamily: Font.FontSemiBold,
                                color: Colors.black_color,
                              }}>
                              {item.club_name}
                            </Text>
                            <View style={{flexDirection: 'row'}}>
                              <Image
                                source={{
                                  uri:
                                    config.img_url +
                                    item.club_nationality_image,
                                }}
                                style={{
                                  height: (mobileW * 3.5) / 100,
                                  width: (mobileW * 3.5) / 100,
                                  marginTop: (mobileW * 1) / 100,
                                }}></Image>

                              <Text
                                style={{
                                  fontSize: (mobileW * 2.8) / 100,
                                  fontFamily: Font.FontMedium,
                                  color: Colors.lightBlck,
                                  marginTop: (mobileH * 0.5) / 100,
                                  marginLeft: (mobileW * 1) / 100,
                                }}>
                                {item.club_nationality_name}
                              </Text>
                            </View>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 35) / 100,
                              flexDirection: 'row',
                              justifyContent: 'flex-end',
                              alignItems: 'center',
                            }}>
                            {item.proposal_status == 0 && (
                              <TouchableOpacity
                                style={{
                                  width: (mobileW * 33) / 100,
                                  alignItems: 'flex-end',
                                }}
                                onPress={() => {
                                  this.meeting_request(item.proposal_id);
                                }}
                                activeOpacity={0.7}>
                                <LinearGradient
                                  style={{
                                    paddingVertical: (mobileH * 0.6) / 100,

                                    borderRadius: (mobileW * 8) / 100,
                                    width: (mobileW * 32) / 100,
                                  }}
                                  start={{x: 1, y: 0}}
                                  end={{x: 1, y: 1}}
                                  colors={[
                                    Colors.ButtonGreen,
                                    Colors.ButtonYellow,
                                  ]}>
                                  <Text
                                    style={{
                                      fontSize: (mobileW * 2.5) / 100,
                                      fontFamily: Font.FontSemiBold,
                                      color: Colors.whiteColor,
                                      textAlign: 'center',
                                    }}>
                                    {Lang_chg.meeting_request[config.language]}
                                  </Text>
                                </LinearGradient>
                              </TouchableOpacity>
                            )}
                            {item.proposal_status == 6 && (
                              <View
                                style={{
                                  // backgroundColor:'red',
                                  flexDirection: 'row',
                                  alignItems: 'flex-end',
                                  justifyContent: 'flex-end',
                                  width: (mobileW * 33) / 100,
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
                            {item.proposal_status == 8 && (
                              <View
                                style={{
                                  // backgroundColor:'red',
                                  flexDirection: 'row',
                                  alignItems: 'flex-end',
                                  justifyContent: 'flex-end',
                                  width: (mobileW * 33) / 100,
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
                                  {Lang_chg.scheduled_Meeting[config.language]}
                                </Text>
                              </View>
                            )}
                            {item.proposal_status == 9 && (
                              <View
                                style={{
                                  // backgroundColor:'red',
                                  flexDirection: 'row',
                                  alignItems: 'flex-end',
                                  justifyContent: 'flex-end',
                                  width: (mobileW * 33) / 100,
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
                                  {Lang_chg.selecetd_txt[config.language]}
                                </Text>
                              </View>
                            )}
                            {item.proposal_status == 7 && (
                              <View
                                style={{
                                  // backgroundColor:'red',
                                  flexDirection: 'row',
                                  alignItems: 'flex-end',
                                  justifyContent: 'flex-end',
                                  width: (mobileW * 33) / 100,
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
                                  {Lang_chg.Reject[config.language]}
                                </Text>
                              </View>
                            )}
                          </View>
                        </View>
                      </LinearGradient>
                    </TouchableOpacity>
                  )}></FlatList>
              ) : (
                <View
                  style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      textAlign: 'center',
                      fontFamily: Font.FontMedium,
                      color: Colors.black_color,
                      marginTop: (mobileH * 5) / 100,
                    }}>
                    {Lang_chg.empthyclub[config.language]}
                  </Text>
                </View>
              )}
            </KeyboardAwareScrollView>
          </View>
        </SafeAreaView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.lightBlck,
    marginTop: (mobileW * 6) / 100,
  },
  image: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: 'contain',
  },
  ViewText: {
    flexDirection: 'row',
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    //padding: mobileW * 0.2 / 100,
  },
  TextInputStyle: {
    width: (mobileW * 77) / 100,
    color: Colors.black_color,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: 'center',
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  BottomLine: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.greyColor,
  },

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
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: (mobileW * 46) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: 'center',
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileW * 1) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 38) / 100,
    alignItems: 'center',
  },
  Nametxt: {
    fontSize: (mobileW * 4.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  ProposalView: {
    width: (mobileW * 92) / 100,
    marginTop: (mobileH * 2) / 100,
    alignSelf: 'center',
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 4) / 100,
    paddingVertical: (mobileH * 1.2) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 2) / 100,
  },

  ViewText1: {
    flexDirection: 'row',
    width: (mobileW * 42) / 100,
    alignSelf: 'center',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
  },
  ArrowStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 5) / 100,
    resizeMode: 'contain',
  },
  ProposalView1: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 1) / 100,
    alignItems: 'center',
    paddingVertical: (mobileH * 2.2) / 100,
    marginTop: (mobileH * 2.5) / 100,
    alignSelf: 'center',
    borderColor: Colors.Greentxt,
    borderWidth: 0.4,
  },
});
