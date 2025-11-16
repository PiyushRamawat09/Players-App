import React, {Component} from 'react';
import {
  Text,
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
import ProgressCircle from 'react-native-progress-circle';
import ProgressBar from 'react-native-animated-progress';
import RBSheet from 'react-native-raw-bottom-sheet';

class T_PlayersDeatil extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 0,
      sendproposalModal: false,
      show_modal: false,
      headerList: [
        {id: 0, name: Lang_chg.Profile[config.language], status: true},
        {id: 1, name: Lang_chg.newsvideo[config.language], status: false},
        {id: 2, name: Lang_chg.statistics[config.language], status: false},
      ],

      player_arr: 'NA',
      statics_arr: 'NA',
      news_arr: 'NA',
      club_img: '',
      club_name: '',
      club_color: '',
      save_status: '',
      user_id: '',
      player_id: this.props.route.params.player_id,
      item: this.props.route.params.item,
      project_id: this.props.route.params.project_id,

      description: '',
      nationality_id: '',
      nationality_image: '',
      nationality_name: '',
      position_name: '',
      // ------bestProfile------------
      modalBestProfile: false,
      best_position_id: '',
      best_position: '',
      positionArr: '',
      positionArr1: '',

      // ------nationality------------
      modalNationality: false,
      search_nationality: '',
      nationality_id: '',
      nationality: '',
      nationality_arr: '',
      nationality_arr1: '',

      subscription_status: 0,
      user_id: '',
      free_version: '', // "0=ended,1=active"
      reportModal: false,
    };
  }

  componentDidMount() {
    consolepro.consolelog('i am at footer profile page item', this.state.item);
    let {player_id, item, project_id} = this.state;
    consolepro.consolelog('player_id', this.state.player_id);
    // consolepro.consolelog({player_id,item,project_id})
    if (project_id != 0) {
      this.setState({
        position_id: item.position_id,
        best_position_id: item.position_id,
        position_name: item.position_name,
        nationality_id: item.NationalityImage.nationality_id,
        nationality_image: item.NationalityImage.nationality_image,
        nationality_name: item.NationalityImage.nationality_name,
        description: item.project_description,
      });
    }
    this.getplayerDetails();
    this.getnationalityArr();
    this.getpositionArr();
  }
  getnationalityArr = async () => {
    let user_id = await localStorage.getItemString('user_id');
    let url = config.baseURL + 'get_nationality.php?user_id=' + user_id;
    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          var data = obj.nationality_arr;
          if (data != 'NA') {
            this.setState({
              nationality_arr: obj.nationality_arr,
              nationality_arr1: obj.nationality_arr,
            });
          } else {
            this.setState({nationality_arr: 'NA', nationality_arr1: 'NA'});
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
  _searchnationality = textToSearch => {
    let {nationality_arr} = this.state;
    this.setState({search_nationality: textToSearch});
    let data1 = this.state.nationality_arr1;
    if (data1 != 'NA') {
      consolepro.consolelog('data1', data1);
      if (data1 != 'NA') {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return (
            item.nationality_name.toString().toLowerCase().indexOf(text_data) >=
            0
          );
        });

        if (newData.length > 0) {
          this.setState({nationality_arr: newData});
        } else if (newData.length <= 0) {
          this.setState({nationality_arr: 'NA'});
        }
      }
    }
  };

  selectNationality = (item, index) => {
    let data1 = this.state.nationality_arr;
    let data2 = this.state.nationality_arr1;
    consolepro.consolelog({data1, data2});
    let nationality = '';
    let nationality_id = '';

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;
    nationality = data1[index].nationality_name;
    nationality_id = data1[index].nationality_id;
    this.setState({
      nationality_arr: data1,
      nationality_arr1: data2,
      nationality_id: data1[index].nationality_id,
      nationality: data1[index].nationality_name,
      nationality_name: data1[index].nationality_name,
      nationality_image: data1[index].image,
    });
    setTimeout(() => {
      consolepro.consolelog('nationality_arrrrrr', this.state.nationality_arr);
    }, 500);
    this.setState({modalNationality: false});
    setTimeout(() => {
      this.sendproposal_modal.open();
    }, 500);
  };

  check_nationality = () => {
    let data = this.state.nationality_arr;
    let data1 = this.state.nationality_arr1;
    let nationality_id = this.state.nationality_id;
    consolepro.consolelog({data, nationality_id});

    this.setState({nationality_arr: data1, modalNationality: true});
  };

  // ------------------------best profile------------------
  getpositionArr = async () => {
    let user_id = await localStorage.getItemString('user_id');
    let url = config.baseURL + 'best_profile_position.php?user_id=' + user_id;
    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          var data = obj.position_arr;
          if (data != 'NA') {
            this.setState({
              positionArr: obj.position_arr,
              positionArr1: obj.position_arr,
            });
          } else {
            this.setState({positionArr: 'NA', positionArr1: 'NA'});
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

  selectBestProfile = id => {
    consolepro.consolelog('id', id);
    let data = this.state.positionArr;
    let data1 = this.state.positionArr1;

    let best_position_id = '';
    let best_position_name = '';

    for (let i = 0; i < data.length; i++) {
      data[i].status = false;
    }
    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data.length; i++) {
      if (id == data[i].position_id) {
        data[i].status = true;
        best_position_id = data[i].position_id;
        best_position_name = data[i].position;
        // position=data[i].position;
      }
    }

    this.setState({
      positionArr: data,
      positionArr1: data,
      best_position_id: best_position_id,
      best_position: best_position_name,
      position_name: best_position_name,
      position: best_position_name,
    });
    this.setState({modalBestProfile: false});
    setTimeout(() => {
      this.sendproposal_modal.open();
    }, 500);
  };

  getplayerDetails = async page => {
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
        'club_get_player_information.php?user_id=' +
        result.user_id +
        '&player_id=' +
        this.state.player_id;
      consolepro.consolelog('url', url);
      apifuntion
        .getApi(url, page)
        .then(obj => {
          consolepro.consolelog(obj);
          if (obj.success == 'true') {
            consolepro.consolelog('obj 56546', obj);

            this.setState({refresh: false, save_status: obj.getSaveStatus});

            if (obj.news_arr != 'NA') {
              this.setState({news_arr: obj.news_arr});
            }
            if (obj.statics_arr != 'NA') {
              this.setState({statics_arr: obj.statics_arr});
            }
            if (obj.user_details != 'NA') {
              this.setState({
                player_arr: obj.user_details,
                club_img: obj.user_details.actual_team_name.image,
                club_name: obj.user_details.actual_team_name.name,
                club_color: obj.user_details.actual_team_name.club_color,
              });
              if (this.state.project_id == 0) {
                this.setState({
                  // position_id:obj.user_details.position_id ,
                  // position_name:obj.user_details.position_name,
                  // nationality_id:obj.user_details.nationality_id,
                  // nationality_image:obj.user_details.nationality_image,
                  // nationality_name:obj.user_details.nationality_name,
                });
              }
            }
            consolepro.consolelog(
              'club image',
              obj.user_details.actual_team_name.image,
            );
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

  saveplayer = () => {
    // let url = config.baseURL + "recruiter_save_unsave.php";
    let url =
      config.baseURL +
      'recruiter_save_unsave.php?user_id=' +
      this.state.user_id +
      '&other_user_id=' +
      this.state.player_arr.user_id +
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
              player_arr[i].saved_status = !player_arr[i].saved_status;
            }
          }

          this.setState({
            player_arr: player_arr,
          });
          this.getplayerDetails(1);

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

  sendproposal = async () => {
    consolepro.consolelog('I am in send proposal');
    let {project_id, position_note, description, player_id} = this.state;
    consolepro.consolelog({
      project_id,
      position_note,
      description,
      player_id,
    });
    let nationality_id = this.state.player_arr.nationality_id;
    let best_position_id = this.state.player_arr.position_id;
    consolepro.consolelog({nationality_id, best_position_id});
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({user_id: result});
    }
    let url = '';
    // if (best_position_id == '') {
    //   msgProvider.toast(msgText.emptypositionsingle[config.language], 'center');
    //   return false;
    // }
    // if (nationality_id == '') {
    //   msgProvider.toast(msgText.emptynationality[config.language], 'center');
    //   return false;
    // }
    if (description.trim() == '') {
      msgProvider.toast(msgText.emptyContactMessage[config.language], 'center');
      return false;
    }

    url = config.baseURL + 'club_send_proposals_to_searched_player.php';

    var data = new FormData();
    data.append('user_id', user_id_get);
    data.append('project_id', 0);
    data.append('position_id', best_position_id);
    data.append('nationality_id', nationality_id);
    data.append('note', description.trim());
    data.append('player_id', player_id);

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    // return false;
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.sendproposal_modal.close();
          this.setState({show_modal: false});
          this.setState({
            project_id: '',
            position_note: '',
            description: '',
            nationality_id: '',
            best_position_id: '',
          });
          this.props.navigation.navigate('T_proposals');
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

  render() {
    return (
      <View style={{flex: 1, backgroundColor: Colors.whiteColor}}>
        <SafeAreaView style={{flex: 0}} />
        <StatusBar
          hidden={false}
          //backgroundColor={Colors.back_color}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        {/* report */}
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
                      other_user_id: this.state.player_id,
                      report_type: 3,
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

        <RBSheet
          ref={ref => {
            this.sendproposal_modal = ref;
          }}
          closeOnPressMask={true}
          closeOnDragDown={true}
          dragFromTopOnly={true}
          height={(mobileH * 50) / 100}
          openDuration={250}
          animationType={'slide'}
          customStyles={{
            container: {
              justifyContent: 'center',
              alignItems: 'center',
              borderTopLeftRadius: (mobileW * 4) / 100,
              borderTopRightRadius: (mobileW * 4) / 100,
            },
            draggableIcon: {
              backgroundColor: '#000',
              width: (mobileW * 18) / 100,
              height: (mobileH * 0.5) / 100,
            },
          }}>
          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              width: mobileW,
              paddingBottom: (mobileH * 5) / 100,
            }}
            keyboardShouldPersistTaps="handled">
            <View style={{width: (mobileW * 85) / 100, alignSelf: 'center'}}>
              {this.state.project_id == 0 && (
                <>
                  {/* ---------position-------- */}
                  {/* <Text
                    style={{
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.lightBlck,
                    }}
                  >
                    {Lang_chg.postion[config.language]}
                  </Text>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.sendproposal_modal.close();
                      setTimeout(() => {
                        this.setState({
                          positionArr: this.state.positionArr1,
                          modalBestProfile: true,
                        });
                      }, 500);
                    }}
                    style={{
                      flexDirection: "row",
                      width: (mobileW * 85) / 100,
                      alignSelf: "center",
                      justifyContent: "center",
                      alignItems: "center",
                      paddingTop: (mobileW * 1) / 100,
                    }}
                  >
                    {this.state.best_position != "" ? (
                      <Text
                        style={{
                          width: (mobileW * 80) / 100,
                          color: Colors.black_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontMedium,
                          paddingVertical: (mobileW * 2) / 100,
                        }}
                      >
                        {this.state.best_position}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: (mobileW * 80) / 100,
                          color: Colors.txtintxt_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontMedium,
                          paddingVertical: (mobileW * 2) / 100,
                        }}
                      >
                        {Lang_chg.SelectPosition[config.language]}
                      </Text>
                    )}

                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: "contain",
                      }}
                      source={localimag.RightArrow}
                    ></Image>
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View> */}
                  {/* ---------position-------- */}

                  {/* ---------position-------- */}

                  {/* <Text
                    style={{
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileH * 2) / 100,
                    }}>
                    {Lang_chg.Nationality[config.language]}
                  </Text> */}

                  {/* <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.sendproposal_modal.close();
                      setTimeout(() => {
                        this.setState({
                          nationality_arr: this.state.nationality_arr1,
                          modalNationality: true,
                        });
                      }, 500);
                    }}
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingTop: (mobileW * 1) / 100,
                    }}>
                    {/* {this.state.nationality_image!=''&&   */}
                  {/* <View
                      style={{
                        width: (mobileW * 5) / 100,
                        paddingLeft: (mobileW * 1.3) / 100,
                      }}>
                      <Image
                        style={{
                          height: (mobileW * 3.7) / 100,
                          width: (mobileW * 3.7) / 100,
                        }}
                        source={
                          this.state.nationality_image != ''
                            ? {
                                uri:
                                  config.img_url + this.state.nationality_image,
                              }
                            : localimag.userplaceholder
                        }></Image>
                    </View>
                    {this.state.nationality != '' ? (
                      <Text
                        style={{
                          width: (mobileW * 75) / 100,
                          color: Colors.black_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: 'center',
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontMedium,
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        {this.state.nationality}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: (mobileW * 75) / 100,
                          color: Colors.txtintxt_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: 'center',
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontMedium,
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        {Lang_chg.SelectNationality}
                      </Text>
                    )}
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image> */}
                  {/* </TouchableOpacity> */}

                  {/* <View style={styles.BottomLine}></View> */}

                  {/* ---------position-------- */}
                  {/* -------------description------- */}
                  <Text
                    style={{
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileH * 2) / 100,
                    }}>
                    {Lang_chg.sendMessageToSoccerPlayer[config.language]}
                  </Text>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.setState({
                        positionArr: this.state.positionArr1,
                        modalBestProfile: true,
                      });
                    }}
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingTop: (mobileW * 1) / 100,
                    }}>
                    <TextInput
                      keyboardType="default"
                      returnKeyType="done"
                      // onChangeText={(txt) => { this.search(txt, 1) }}
                      maxLength={250}
                      style={{
                        width: (mobileW * 80) / 100,
                        color: Colors.black_color,
                        // justifyContent: 'center',
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: 'center',
                        fontSize: (mobileW * 3.8) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 2) / 100,
                      }}
                      onChangeText={txt => this.setState({description: txt})}
                      placeholder={Lang_chg.enterMessage_txt[config.language]}
                      placeholderTextColor={Colors.txtintxt_color}
                    />

                    {/* <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image> */}
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View>
                </>
              )}

              <Text
                style={{
                  fontFamily: Font.FontBold,
                  fontSize: (mobileW * 4) / 100,
                  color: Colors.lightBlck,
                  marginTop: (mobileH * 2) / 100,
                }}>
                {
                  Lang_chg.youWillrecievetheFollowingInformation[
                    config.language
                  ]
                }
              </Text>

              <Text
                style={{
                  fontFamily: Font.FontMedium,
                  fontSize: (mobileW * 4) / 100,
                  color: Colors.lightBlck,
                  marginTop:
                    this.state.project_id == 0 ? (mobileH * 2) / 100 : 0,
                }}>
                {Lang_chg.ContractPeriod[config.language]}
              </Text>
              <Text
                style={{
                  fontFamily: Font.FontMedium,
                  fontSize: (mobileW * 4) / 100,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 5) / 100,
                }}>
                {Lang_chg.TransferOwnerAddM[config.language]}
              </Text>
              <Text
                style={{
                  fontFamily: Font.FontMedium,
                  fontSize: (mobileW * 4) / 100,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 5) / 100,
                }}>
                {Lang_chg.Note[config.language]}
              </Text>
            </View>
            <TouchableOpacity
              // onPress={() => {this.setState({sendproposalModal:false}),this.props.navigation.navigate('T_proposals')}}
              onPress={() => this.sendproposal()}
              activeOpacity={0.7}
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: 'center',
                marginBottom: (mobileW * 10) / 100,
                marginTop: (mobileW * 10) / 100,
              }}>
              <LinearGradient
                style={{
                  paddingHorizontal: (mobileW * 2) / 100,
                  alignSelf: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: (mobileW * 8) / 100,
                  width: (mobileW * 90) / 100,
                  paddingVertical: (mobileW * 2.5) / 100,
                  marginTop: (mobileW * 5) / 100,
                  marginBottom: (mobileW * 3) / 100,
                }}
                start={{x: 1, y: 0}}
                end={{x: 1, y: 1}}
                colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.whiteColor,
                  }}>
                  {Lang_chg.Send[config.language]}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </KeyboardAwareScrollView>
        </RBSheet>
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalNationality}
          onRequestClose={() => {
            this.setState({modalNationality: false});
          }}>
          <View style={{flex: 1, backgroundColor: Colors.whiteColor}}>
            <SafeAreaView style={styles.container}>
              <StatusBar
                hidden={false}
                backgroundColor={Colors.whiteColor}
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
                  onPress={() => this.setState({modalNationality: false})}>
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
                    {Lang_chg.Nationality[config.language]}
                  </Text>
                </View>
              </View>

              <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  width: mobileW,
                  height: mobileH,
                  alignItems: 'center',
                  borderTopRightRadius: (mobileW * 2) / 100,
                  borderTopLeftRadius: (mobileW * 2) / 100,
                  backgroundColor: Colors.whiteColor,
                }}
                keyboardShouldPersistTaps="handled">
                <View
                  style={{
                    marginTop: (mobileH * 3.5) / 100,
                    // marginBottom: mobileH * 1.2 / 100,
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: (mobileH * 6) / 100,
                    borderRadius: (mobileW * 7) / 100,
                    borderColor: Colors.Grey2,
                    borderWidth: (mobileW * 0.1) / 100,
                    backgroundColor: Colors.whiteColor,
                  }}>
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Image
                      resizeMode="contain"
                      style={{
                        paddingLeft: (mobileW * 6) / 100,
                        width: (mobileW * 5) / 100,
                        height: (mobileW * 5) / 100,
                      }}
                      source={localimag.SearchIcon}></Image>
                  </View>
                  <TextInput
                    keyboardType="default"
                    returnKeyType="done"
                    // onChangeText={(txt) => { this.search(txt, 1) }}
                    maxLength={50}
                    style={{
                      color: Colors.black_color,
                      width: (mobileW * 65) / 100,
                      fontSize: (mobileW * 3.75) / 100,
                      fontFamily: Font.FontMedium,
                    }}
                    onChangeText={txt => this._searchnationality(txt)}
                    ref={input => {
                      this.search_nationality = input;
                    }}
                    placeholder={Lang_chg.SearchText[config.language]}
                    placeholderTextColor={Colors.placeholder_color}></TextInput>
                  <TouchableOpacity
                    onPress={() => {
                      this.search_nationality.clear(),
                        this.setState({
                          nationality_arr: this.state.nationality_arr1,
                        });
                    }}
                    style={{
                      width: '10%',
                      alignItems: 'flex-end',
                      justifyContent: 'center',
                      paddingRight: (mobileW * 2) / 100,
                    }}>
                    <Image
                      style={{width: 15, height: 15, resizeMode: 'contain'}}
                      source={localimag.gray_cancel}></Image>
                  </TouchableOpacity>
                </View>

                <View
                  style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
                  {this.state.nationality_arr != 'NA' ? (
                    <FlatList
                      data={this.state.nationality_arr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({item, index}) => {
                        consolepro.consolelog('item', item);
                        return (
                          <View>
                            <TouchableOpacity
                              onPress={() =>
                                this.selectNationality(item, index)
                              }
                              style={{
                                width: (mobileW * 90) / 100,
                                alignSelf: 'center',
                                flexDirection: 'row',
                                alignItems: 'center',
                                paddingVertical: (mobileH * 0.8) / 100,
                                marginTop: (mobileH * 2.5) / 100,
                              }}>
                              <Image
                                source={{uri: config.img_url + item.image}}
                                resizeMode="contain"
                                style={{
                                  height: (mobileW * 6) / 100,
                                  width: (mobileW * 6) / 100,
                                }}
                              />
                              <View
                                style={[
                                  {
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignSelf: 'center',
                                    alignItems: 'center',
                                    width: (mobileW * 84) / 100,
                                  },
                                ]}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3.5) / 100,
                                    fontFamily: Font.FontRegular,
                                    color: Colors.black_color,
                                    marginLeft: (mobileW * 2.5) / 100,
                                  }}>
                                  {item.nationality_name}
                                </Text>
                                {item.status == true && (
                                  <Image
                                    source={localimag.Greencheck}
                                    resizeMode="contain"
                                    style={{
                                      height: (mobileW * 4) / 100,
                                      width: (mobileW * 4) / 100,
                                      marginTop: (mobileW * 0.8) / 100,
                                    }}
                                  />
                                )}
                              </View>
                            </TouchableOpacity>
                            <View style={styles.BottomLine}></View>
                          </View>
                        );
                      }}
                    />
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: 'center',
                        alignItems: 'center',
                        marginTop: (mobileH * 10) / 100,
                      }}>
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontRegular,
                          color: Colors.black_color,
                          marginLeft: (mobileW * 3.5) / 100,
                        }}>
                        {Lang_chg.nonationality}
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
            </SafeAreaView>
          </View>
        </Modal>
        <Modal
          animationType="slide"
          transparent
          visible={this.state.modalBestProfile}
          onRequestClose={() => {
            this.setState({modalBestProfile: false});
          }}>
          <SafeAreaView style={{flex: 1, backgroundColor: Colors.white_color}}>
            <StatusBar
              hidden={false}
              backgroundColor={Colors.white_color}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />

            <View style={{flex: 1, backgroundColor: Colors.whiteColor}}>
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
                  onPress={() => {
                    this.setState({modalBestProfile: false});
                  }}>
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
                    {Lang_chg.PositionPlayingField[config.language]}
                  </Text>
                </View>
              </View>

              <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  width: mobileW,
                  height: mobileH,
                  alignItems: 'center',
                  borderTopRightRadius: (mobileW * 2) / 100,
                  borderTopLeftRadius: (mobileW * 2) / 100,
                  backgroundColor: Colors.whiteColor,
                }}
                keyboardShouldPersistTaps="handled">
                {this.state.positionArr != 'NA' ? (
                  <FlatList
                    data={this.state.positionArr}
                    renderItem={({item, index}) => (
                      <View>
                        <TouchableOpacity
                          onPress={() =>
                            this.selectBestProfile(item.position_id)
                          }
                          style={styles.ComomFlexDirection}>
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              alignSelf: 'center',
                              alignItems: 'center',
                              width: (mobileW * 80) / 100,
                            }}>
                            <Text
                              style={[
                                {
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.lightBlck,
                                  marginTop: (mobileW * 6) / 100,
                                  marginLeft: (mobileW * 1) / 100,
                                  marginTop: (mobileH * 2) / 100,
                                },
                              ]}>
                              {item.position}
                            </Text>
                            {item.status == true && (
                              <Image
                                source={localimag.Greencheck}
                                resizeMode="contain"
                                style={{
                                  height: (mobileW * 4) / 100,
                                  width: (mobileW * 4) / 100,
                                  marginTop: (mobileH * 3) / 100,
                                }}
                              />
                            )}
                          </View>
                        </TouchableOpacity>
                        <View
                          style={{
                            borderBottomWidth: 0.8,
                            borderBottomColor: Colors.Grey3,
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            paddingTop: (mobileH * 0.7) / 100,
                          }}></View>
                      </View>
                    )}
                  />
                ) : (
                  <View
                    style={{
                      width: (mobileW * 90) / 100,
                      alignSelf: 'center',
                      alignItems: 'center',
                      marginTop: (mobileH * 10) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        fontFamily: Font.FontRegular,
                        color: Colors.black_color,
                        marginLeft: (mobileW * 3.5) / 100,
                      }}>
                      {Lang_chg.no_division}
                    </Text>
                  </View>
                )}
              </KeyboardAwareScrollView>
            </View>
          </SafeAreaView>
        </Modal>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            this.setState({show_modal: false});
          }}
          style={{flex: 1, backgroundColor: Colors.whiteColor}}>
          <ImageBackground
            style={{
              height: (mobileW * 90) / 100,
              width: (mobileW * 100) / 100,
            }}
            source={{uri: config.img_url + this.state.player_arr.image}}>
            <LinearGradient
              colors={['#00000990', '#00000000']}
              start={{x: 0, y: 0.6}}
              end={{x: 0, y: 0}}
              style={{
                height: (mobileW * 90) / 100,
                width: (mobileW * 100) / 100,
                elevation: 5,
                shadowColor: '#000',
                shadowOffset: {width: 0, height: 1},
                shadowOpacity: 0.1,
                shadowRadius: 5,
              }}>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: (mobileW * 4) / 100,
                }}>
                <TouchableOpacity
                  onPress={() => {
                    this.props.navigation.goBack();
                  }}
                  style={{width: '5%'}}>
                  <Image
                    source={localimag.BackArrow}
                    resizeMode="cover"
                    style={{
                      tintColor: Colors.whiteColor,
                      width: (mobileW * 4.5) / 100,
                      height: (mobileW * 4.5) / 100,
                      alignSelf: 'center',
                    }}></Image>
                </TouchableOpacity>
                <View style={{width: (mobileW * 75) / 100}}></View>
                <TouchableOpacity
                  style={{width: '8%'}}
                  onPress={() => {
                    this.saveplayer();
                  }}>
                  {this.state.save_status == 0 ? (
                    <Image
                      source={localimag.bookmarkgreen}
                      resizeMode="cover"
                      style={{
                        width: (mobileW * 3.8) / 100,
                        height: (mobileW * 3.8) / 100,
                        alignSelf: 'center',
                        tintColor: Colors.whiteColor,
                      }}></Image>
                  ) : (
                    <Image
                      source={localimag.bookmarkgreen}
                      resizeMode="cover"
                      style={{
                        width: (mobileW * 3.8) / 100,
                        height: (mobileW * 3.8) / 100,
                        alignSelf: 'center',
                      }}></Image>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={{width: '7%'}}
                  onPress={() => this.setState({reportModal: true})}>
                  <Image
                    source={localimag.dots}
                    resizeMode="cover"
                    style={{
                      width: (mobileW * 4.5) / 100,
                      height: (mobileW * 4.5) / 100,
                      alignSelf: 'center',
                    }}></Image>
                </TouchableOpacity>
              </View>

              <View
                style={{
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  flexDirection: 'row',
                  bottom: 15,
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
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 6.8) / 100,
                    }}>
                    {this.state.player_arr.name}, {this.state.player_arr.age}
                  </Text>
                  <Text
                    style={{
                      color: Colors.whiteColor,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 5) / 100,
                      marginTop: (mobileW * 1) / 100,
                    }}>
                    {this.state.player_arr.position_name}
                  </Text>

                  <Image
                    style={{
                      height: (mobileW * 8) / 100,
                      width: (mobileW * 8) / 100,
                      marginTop: (mobileW * 1) / 100,
                    }}
                    source={localimag.T_No}></Image>
                </View>
                <View
                  style={{
                    width: (mobileW * 30) / 100,
                    marginBottom: (mobileW * 5) / 100,
                    marginTop: (mobileW * 3) / 100,
                  }}>
                  <Image
                    style={{
                      height: (mobileW * 12) / 100,
                      width: (mobileW * 12) / 100,
                      alignSelf: 'center',
                    }}
                    source={{
                      uri: config.img_url + this.state.club_img,
                    }}></Image>
                  <TouchableOpacity
                    onPress={() => {
                      this.state.free_version == 0 &&
                      this.state.subscription_status == 0
                        ? config.subscription_alert(this.props.navigation)
                        : this.sendproposal_modal.open();
                    }}>
                    <LinearGradient
                      colors={['#729E39', '#8ABE46']}
                      start={{x: 0, y: 0.6}}
                      end={{x: 0, y: 0}}
                      style={{
                        paddingVertical: (mobileW * 2) / 100,
                        width: (mobileW * 25) / 100,
                        borderRadius: (mobileW * 5) / 100,
                        marginTop: (mobileW * 4) / 100,
                        alignSelf: 'center',
                      }}>
                      <Text
                        style={{
                          color: Colors.whiteColor,
                          fontFamily: Font.FontBold,
                          fontSize: (mobileW * 2.4) / 100,
                          textAlign: 'center',
                        }}>
                        {Lang_chg.sendproposal[config.language]}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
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
                showsVerticalScrollIndicator={true}
                renderItem={({item, index}) => (
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => {
                      // this.state.show_modal==true&&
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
            <ScrollView
              style={{backgroundColor: '#fff'}}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: (mobileH * 65) / 100,
              }}
              keyboardDismissMode="interactive"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}>
              <View style={{paddingBottom: (mobileH * 40) / 100}}>
                {/* profile tab start */}
                {this.state.tabId == 0 && (
                  <View>
                    {/* general  start */}
                    <View style={styles.headingView}>
                      <View style={styles.headingtxtView}>
                        <Text style={styles.headingtxt}>
                          {Lang_chg.general[config.language]}
                        </Text>
                      </View>
                    </View>
                    {/* general details view start*/}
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
                                this.state.player_arr.nationality_image,
                            }}></Image>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.player_arr.nationality_name}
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
                      {/* ----------------address---------------- */}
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
                              this.state.player_arr.address != '' &&
                                Linking.openURL(
                                  'http://maps.google.com/?q=' +
                                    this.state.player_arr.address,
                                );
                            }}
                            style={{
                              color: Colors.black_color,
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              marginLeft: (mobileW * 1) / 100,
                            }}>
                            {this.state.player_arr.address}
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
                            {this.state.player_arr.dob}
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
                            {this.state.player_arr.height} cm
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
                            {this.state.player_arr.weight} kg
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
                      {/* -----------------best profile---------- */}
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
                            {this.state.player_arr.best_profile_name}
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
                            {this.state.player_arr.year_of_experiance}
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
                          {this.state.player_arr.player_notes}
                        </Text>
                      </View>
                    </View>
                    {/* general details view end*/}
                    {/* general end */}

                    {/* career  start */}
                    <View style={styles.headingView}>
                      <View style={styles.headingtxtView}>
                        <Text style={styles.headingtxt}>
                          {Lang_chg.career[config.language]}
                        </Text>
                      </View>
                    </View>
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
                      {/* --------------------actual team------------------- */}
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                          backgroundColor: Colors.offwhitebg,

                          height: (mobileW * 25) / 100,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: (mobileW * 2) / 100,
                            backgroundColor: this.state.club_color,
                            height: (mobileW * 25) / 100,
                            borderTopLeftRadius: (mobileW * 1) / 100,
                            borderBottomLeftRadius: (mobileW * 1) / 100,
                          }}></View>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            //  backgroundColor:Colors.offwhitebg,
                            backgroundColor: this.state.club_color,
                            opacity: 0.4,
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
                            <View style={{width: (mobileW * 13) / 100}}>
                              <Image
                                style={{
                                  height: (mobileW * 6) / 100,
                                  width: (mobileW * 6) / 100,
                                  alignSelf: 'center',
                                }}
                                source={{
                                  uri: config.img_url + this.state.club_img,
                                }}></Image>
                            </View>
                            <View style={{width: (mobileW * 60) / 100}}>
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.7) / 100,
                                  marginTop: (mobileW * 0.5) / 100,
                                }}>
                                {this.state.club_name}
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
                            <View style={{width: (mobileW * 35) / 100}}>
                              <Text
                                style={{
                                  color: Colors.Grey1,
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
                                {this.state.player_arr.actual_team_from_date}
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

                            <View style={{width: (mobileW * 35) / 100}}>
                              <Text
                                style={{
                                  color: Colors.Grey1,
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
                                {this.state.player_arr.actual_team_to_date}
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
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          {Lang_chg.PreviousTeam[config.language]}
                        </Text>
                      </View>
                      <FlatList
                        data={this.state.player_arr.previous_team_id}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                          marginTop: (mobileW * 3) / 100,
                          //paddingBottom: mobileW * 10 / 100
                        }}
                        renderItem={({item, index}) => (
                          <View
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              //backgroundColor:Colors.offwhitebg,
                              backgroundColor: Colors.whiteColor,
                              height: (mobileW * 25) / 100,
                              flexDirection: 'row',
                              marginBottom: (mobileW * 2) / 100,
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
                                backgroundColor: item.club_color[0],
                                opacity: 0.4,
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
                                <View style={{width: (mobileW * 13) / 100}}>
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
                                <View style={{width: (mobileW * 60) / 100}}>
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
                                <View style={{width: (mobileW * 35) / 100}}>
                                  <Text
                                    style={{
                                      color: Colors.Grey1,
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

                                <View style={{width: (mobileW * 35) / 100}}>
                                  <Text
                                    style={{
                                      color: Colors.Grey1,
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
                          marginBottom: (mobileW * 3) / 100,
                        }}>
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            //paddingVertical:mobileW*2.5/100,
                            flexDirection: 'row',
                            // marginBottom:mobileW*2/100,
                          }}>
                          <View
                            style={{
                              width: (mobileW * 70) / 100,
                              alignSelf: 'center',
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                              marginLeft: (mobileW * 2) / 100,
                            }}>
                            <Text
                              style={{
                                color: Colors.Grey2,
                                fontFamily: Font.FontBold,
                                fontSize: (mobileW * 3.5) / 100,
                                paddingVertical: (mobileW * 1.5) / 100,
                              }}>
                              {Lang_chg.NationalTeam[config.language]}
                            </Text>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 20) / 100,
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                            }}>
                            {this.state.player_arr.have_in_national_team ==
                            0 ? (
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  textAlign: 'center',
                                  paddingVertical: (mobileW * 1.5) / 100,
                                }}>
                                None
                              </Text>
                            ) : (
                              <Text
                                style={{
                                  color: Colors.black_color,
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.5) / 100,
                                  textAlign: 'center',
                                  paddingVertical: (mobileW * 1.5) / 100,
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
                            //paddingVertical:mobileW*2.5/100,
                            flexDirection: 'row',
                            //marginBottom:mobileW*2/100,
                          }}>
                          <View
                            style={{
                              width: (mobileW * 70) / 100,
                              alignSelf: 'center',
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                              marginLeft: (mobileW * 2) / 100,
                            }}>
                            <Text
                              style={{
                                color: Colors.Grey2,
                                fontFamily: Font.FontBold,
                                fontSize: (mobileW * 3.5) / 100,
                                paddingVertical: (mobileW * 1.5) / 100,
                              }}>
                              {Lang_chg.others[config.language]}
                            </Text>
                          </View>
                          <View
                            style={{
                              width: (mobileW * 20) / 100,
                              paddingTop: (mobileW * 2) / 100,
                              paddingBottom: (mobileW * 2) / 100,
                            }}>
                            <Text
                              style={{
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                                textAlign: 'center',
                                paddingVertical: (mobileW * 1.5) / 100,
                              }}>
                              {this.state.player_arr.others}
                            </Text>
                          </View>
                        </View>

                        <View></View>
                      </View>

                      {/* Extra end */}
                    </View>
                    {/* career end */}

                    {/* mediaclHistory  start */}
                    <View style={styles.headingView}>
                      <View style={styles.headingtxtView}>
                        <Text style={styles.headingtxt}>
                          {Lang_chg.mediaclHistory[config.language]}
                        </Text>
                      </View>
                    </View>

                    <View>
                      {/* <View style={{width:mobileW*90/100,
                                    alignSelf:'center',
                                    paddingVertical:mobileW*2/100
                                    }}>
                            <Text style={{color:Colors.Grey2,
                                        fontFamily:Font.FontSemiBold,
                                        fontSize:mobileW*3.6/100,
                                        marginTop:mobileW*0.5/100,
                                        }}>{Lang_chg.injuries[config.language]}
                            </Text>
                        </View>
                        <View  style={{ width:mobileW*30/100,
                                        paddingTop:mobileW*2/100,
                                        paddingBottom:mobileW*2/100,
                                        flexDirection:'row',
                                        justifyContent:'flex-end'

                                        }}>
                            <Text style={{color:Colors.black_color,
                                          fontFamily:Font.FontSemiBold,
                                          fontSize:mobileW*3.5/100,
                                          marginLeft:mobileW*1/100,
                                        }}>None
                            </Text>
                        </View>
                        {this.state.injuries==1 &&
                        <View style={{width:mobileW*90/100,
                                        alignSelf:'center',
                                        paddingVertical:mobileW*2/100,
                                        flexDirection:'row',
                                        }}>
                            <View style={{width:mobileW*35/100,
                                        alignSelf:'center',
                                        paddingVertical:mobileW*2/100,
                                        borderColor:Colors.Grey2,
                                        borderWidth:1,
                                        borderRadius:mobileW*1/100,
                                        marginRight:mobileW*2/100,
                                        }}>
                                <Text style={{color:Colors.black_color,
                                            fontFamily:Font.FontSemiBold,
                                            fontSize:mobileW*3.6/100,
                                            marginTop:mobileW*0.5/100,
                                            textAlign:'center'
                                            }}>{this.state.player_arr.injuries_text}
                                </Text>
                            </View>
                          
                        </View>} */}
                      {/* line */}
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
                          <Text
                            style={{
                              color: Colors.Grey2,
                              fontFamily: Font.FontBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.injuries[config.language]}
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
                          {this.state.player_arr.injuries == 0 && (
                            <Text
                              style={{
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                                marginLeft: (mobileW * 1) / 100,
                              }}>
                              None
                            </Text>
                          )}
                        </View>
                      </View>
                      {this.state.player_arr.injuries == 1 && (
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            paddingVertical: (mobileW * 2) / 100,
                            flexDirection: 'row',
                          }}>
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
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.6) / 100,
                                marginTop: (mobileW * 0.5) / 100,
                                textAlign: 'center',
                              }}>
                              {this.state.player_arr.injuries_text}
                            </Text>
                          </View>
                        </View>
                      )}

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
                              color: Colors.Grey2,
                              fontFamily: Font.FontBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.surgeries[config.language]}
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
                          {this.state.player_arr.surgeries == 0 && (
                            <Text
                              style={{
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                                marginLeft: (mobileW * 1) / 100,
                              }}>
                              None
                            </Text>
                          )}
                        </View>
                      </View>
                      {this.state.player_arr.surgeries == 1 && (
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            paddingVertical: (mobileW * 2) / 100,
                            flexDirection: 'row',
                          }}>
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
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.6) / 100,
                                marginTop: (mobileW * 0.5) / 100,
                                textAlign: 'center',
                              }}>
                              {this.state.player_arr.surgeries_text}
                            </Text>
                          </View>
                        </View>
                      )}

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
                              color: Colors.Grey2,
                              fontFamily: Font.FontBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.allergies[config.language]}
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
                          {this.state.player_arr.allergies == 0 && (
                            <Text
                              style={{
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                                marginLeft: (mobileW * 1) / 100,
                              }}>
                              None
                            </Text>
                          )}
                        </View>
                      </View>
                      {this.state.player_arr.allergies == 1 && (
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            paddingVertical: (mobileW * 2) / 100,
                            flexDirection: 'row',
                          }}>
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
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.6) / 100,
                                marginTop: (mobileW * 0.5) / 100,
                                textAlign: 'center',
                              }}>
                              {this.state.player_arr.allergies_text}
                            </Text>
                          </View>
                        </View>
                      )}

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
                              color: Colors.Grey2,
                              fontFamily: Font.FontBold,
                              fontSize: (mobileW * 3.5) / 100,
                            }}>
                            {Lang_chg.other[config.language]}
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
                          {this.state.player_arr.other_medical_history == 0 && (
                            <Text
                              style={{
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.5) / 100,
                                marginLeft: (mobileW * 1) / 100,
                              }}>
                              None
                            </Text>
                          )}
                        </View>
                      </View>
                      {this.state.player_arr.other_medical_history == 1 && (
                        <View
                          style={{
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                            paddingVertical: (mobileW * 2) / 100,
                            flexDirection: 'row',
                          }}>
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
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 3.6) / 100,
                                marginTop: (mobileW * 0.5) / 100,
                                textAlign: 'center',
                              }}>
                              {this.state.player_arr.other_medical_history_text}
                            </Text>
                          </View>
                        </View>
                      )}
                    </View>

                    {/* mediaclHistory end */}

                    {/* skills  start */}
                    <View style={styles.headingView}>
                      <View style={styles.headingtxtView}>
                        <Text style={styles.headingtxt}>
                          {Lang_chg.skills[config.language]}
                        </Text>
                      </View>
                    </View>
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
                        data={this.state.player_arr.skills_ids}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{}}
                        horizontal={true}
                        renderItem={({item, index}) => (
                          <View
                            style={{
                              paddingHorizontal: (mobileW * 4) / 100,
                              paddingVertical: (mobileW * 2) / 100,
                              //borderRadius: mobileW * 8 / 100,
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

                    {/* skills end */}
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
                          paddingBottom: (mobileH * 5) / 100,
                        }}
                        renderItem={({item, index}) => (
                          <TouchableOpacity
                            onPress={() => {
                              item.image_thum != '' &&
                                (item.type == 0
                                  ? this.props.navigation.navigate(
                                      'ViewImage',
                                      {image: item.image_thum},
                                    )
                                  : this.props.navigation.navigate(
                                      'Video_play',
                                      {
                                        thumbnail_img: item.image_thum,
                                        video: item.photo_video,
                                      },
                                    ));
                            }}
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
                            <ImageBackground
                              imageStyle={{
                                borderTopLeftRadius: (mobileW * 1) / 100,
                                borderTopRightRadius: (mobileW * 1) / 100,
                              }}
                              style={{
                                height: (mobileW * 50) / 100,
                                width: (mobileW * 90) / 100,
                              }}
                              source={{uri: config.img_url + item.image_thum}}>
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
                                  color: Colors.Grey2,
                                  fontFamily: Font.FontBold,
                                  fontSize: (mobileW * 3) / 100,
                                }}>
                                {item.description}
                              </Text>
                              <Text
                                style={{
                                  color: Colors.Grey1,
                                  fontFamily: Font.FontBold,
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
                          marginTop: (mobileH * 15) / 100,
                        }}>
                        <Text
                          style={{
                            fontSize: (mobileW * 4) / 100,
                            color: Colors.black_color,
                            fontFamily: Font.FontMedium,
                          }}>
                          No news/video available
                        </Text>
                      </View>
                    )}
                  </View>
                )}
                {/* news/video Tab end */}

                {/* Statistics Tab start */}
                {this.state.tabId == 2 && (
                  <>
                    {this.state.statics_arr != 'NA' ? (
                      <View>
                        <View
                          style={{
                            flexDirection: 'row',
                            width: (mobileW * 100) / 100,
                            alignSelf: 'center',
                            paddingVertical: (mobileW * 3) / 100,
                          }}>
                          <View
                            style={{
                              width: (mobileW * 100) / 100,
                              alignSelf: 'center',
                            }}>
                            <Text
                              style={{
                                fontFamily: Font.FontBold,
                                fontSize: (mobileW * 4) / 100,
                                color: Colors.black_color,
                                textAlign: 'center',
                              }}>
                              {Lang_chg.total_performence[config.language]}
                            </Text>
                          </View>
                        </View>
                        {/* circle pregress bar start */}
                        <View
                          style={{
                            width: (mobileW * 50) / 100,
                            alignSelf: 'center',
                            alignItems: 'center',
                            //paddingVertical:mobileW*2/100
                          }}>
                          <ProgressCircle
                            percent={parseInt(
                              this.state.statics_arr[0].average_statics,
                            )}
                            radius={80}
                            borderWidth={8}
                            color={Colors.greentabbottom}
                            shadowColor={Colors.Grey2}
                            bgColor="#fff">
                            <Text
                              style={{
                                fontFamily: Font.FontSemiBold,
                                fontSize: (mobileW * 8) / 100,
                                color: Colors.greentabbottom,
                              }}>
                              {parseInt(
                                this.state.statics_arr[0].average_statics,
                              )}
                              %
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
                          <View style={{flexDirection: 'row'}}>
                            <View style={{width: (mobileW * 76) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                }}>
                                {Lang_chg.assists[config.language]}
                              </Text>
                            </View>
                            <View style={{width: (mobileW * 10) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                  textAlign: 'right',
                                }}>
                                {parseInt(this.state.statics_arr[0].assists)}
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
                                this.state.statics_arr[0].assists,
                              )}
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
                          <View style={{flexDirection: 'row'}}>
                            <View style={{width: (mobileW * 76) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                }}>
                                {Lang_chg.Goals[config.language]}
                              </Text>
                            </View>
                            <View style={{width: (mobileW * 10) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                  textAlign: 'right',
                                }}>
                                {parseInt(this.state.statics_arr[0].goals)}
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
                                this.state.statics_arr[0].goals,
                              )}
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
                          <View style={{flexDirection: 'row'}}>
                            <View style={{width: (mobileW * 76) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                }}>
                                {Lang_chg.shots[config.language]}
                              </Text>
                            </View>
                            <View style={{width: (mobileW * 10) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                  textAlign: 'right',
                                }}>
                                {parseInt(this.state.statics_arr[0].shots)}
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
                                this.state.statics_arr[0].shots,
                              )}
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
                          <View style={{flexDirection: 'row'}}>
                            <View style={{width: (mobileW * 76) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                }}>
                                {Lang_chg.Appearances[config.language]}
                              </Text>
                            </View>
                            <View style={{width: (mobileW * 10) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                  textAlign: 'right',
                                }}>
                                {parseInt(this.state.statics_arr[0].apperances)}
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
                                this.state.statics_arr[0].apperances,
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
                          <View style={{flexDirection: 'row'}}>
                            <View style={{width: (mobileW * 76) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                }}>
                                {Lang_chg.goal_Saved[config.language]}
                              </Text>
                            </View>
                            <View style={{width: (mobileW * 10) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                  textAlign: 'right',
                                }}>
                                {parseInt(this.state.statics_arr[0].goalsaved)}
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
                                this.state.statics_arr[0].goalsaved,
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
                          <View style={{flexDirection: 'row'}}>
                            <View style={{width: (mobileW * 76) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                }}>
                                {Lang_chg.maximum_speed[config.language]}
                              </Text>
                            </View>
                            <View style={{width: (mobileW * 10) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                  textAlign: 'right',
                                }}>
                                {parseInt(
                                  this.state.statics_arr[0].maximumspeed,
                                )}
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
                                this.state.statics_arr[0].maximumspeed,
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
                          <View style={{flexDirection: 'row'}}>
                            <View style={{width: (mobileW * 76) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                }}>
                                {Lang_chg.dis_covered[config.language]}
                              </Text>
                            </View>
                            <View style={{width: (mobileW * 10) / 100}}>
                              <Text
                                style={{
                                  fontFamily: Font.FontSemiBold,
                                  fontSize: (mobileW * 3.3) / 100,
                                  color: Colors.black_color,
                                  textAlign: 'right',
                                }}>
                                {parseInt(
                                  this.state.statics_arr[0].distancecovered,
                                )}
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
                                this.state.statics_arr[0].distancecovered,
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
                  </>
                )}
                {/* Statistics Tab end */}
              </View>
            </ScrollView>
          </View>
        </TouchableOpacity>
        {/* </SafeAreaView> */}

        {this.state.show_modal == true && (
          <View
            style={{
              width: mobileW,
              height:
                this.state.project_id == 0
                  ? (mobileH * 70) / 100
                  : (mobileH * 70) / 100,
              backgroundColor: Colors.whiteColor,
              position: 'absolute',
              bottom: 0,
              borderTopLeftRadius: (mobileW * 4) / 100,
              borderTopRightRadius: (mobileW * 4) / 100,
            }}>
            {/* line */}
            <TouchableOpacity
              onPress={() => this.setState({show_modal: false})}
              style={{
                width: (mobileW * 18) / 100,
                marginTop: (mobileW * 2.5) / 100,
                marginBottom: (mobileW * 12) / 100,
                alignSelf: 'center',
                paddingVertical: (mobileH * 1) / 100,
              }}>
              <View
                style={{
                  width: (mobileW * 18) / 100,
                  height: (mobileW * 0.8) / 100,
                  backgroundColor: Colors.black_color,
                  alignSelf: 'center',
                }}></View>
            </TouchableOpacity>
            <View style={{width: (mobileW * 85) / 100, alignSelf: 'center'}}>
              {this.state.project_id == 0 && (
                <>
                  {/* ---------position-------- */}
                  <Text
                    style={{
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.lightBlck,
                    }}>
                    {Lang_chg.postion[config.language]}
                  </Text>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.setState({
                        positionArr: this.state.positionArr1,
                        modalBestProfile: true,
                      });
                    }}
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingTop: (mobileW * 1) / 100,
                    }}>
                    {this.state.best_position != '' ? (
                      <Text
                        style={{
                          width: (mobileW * 80) / 100,
                          color: Colors.black_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: 'center',
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontMedium,
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        {this.state.best_position}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: (mobileW * 80) / 100,
                          color: Colors.txtintxt_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: 'center',
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontMedium,
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        {Lang_chg.SelectPosition[config.language]}
                      </Text>
                    )}

                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image>
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View>
                  {/* ---------position-------- */}

                  {/* ---------position-------- */}
                  <Text
                    style={{
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileH * 2) / 100,
                    }}>
                    {Lang_chg.Nationality[config.language]}
                  </Text>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.setState({
                        nationality_arr: this.state.nationality_arr1,
                        modalNationality: true,
                      });
                    }}
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingTop: (mobileW * 1) / 100,
                    }}>
                    {/* {this.state.nationality_image!=''&&   */}
                    <View
                      style={{
                        width: (mobileW * 5) / 100,
                        paddingLeft: (mobileW * 1.3) / 100,
                      }}>
                      <Image
                        style={{
                          height: (mobileW * 3.7) / 100,
                          width: (mobileW * 3.7) / 100,
                        }}
                        source={
                          this.state.nationality_image != ''
                            ? {
                                uri:
                                  config.img_url + this.state.nationality_image,
                              }
                            : localimag.userplaceholder
                        }></Image>
                    </View>
                    {this.state.nationality != '' ? (
                      <Text
                        style={{
                          width: (mobileW * 75) / 100,
                          color: Colors.black_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: 'center',
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontMedium,
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        {this.state.nationality}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: (mobileW * 75) / 100,
                          color: Colors.txtintxt_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: 'center',
                          fontSize: (mobileW * 3.8) / 100,
                          fontFamily: Font.FontMedium,
                          paddingVertical: (mobileW * 2) / 100,
                        }}>
                        {Lang_chg.SelectNationality}
                      </Text>
                    )}
                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image>
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View>
                  {/* ---------position-------- */}
                  {/* -------------description------- */}
                  <Text
                    style={{
                      fontFamily: Font.FontBold,
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.lightBlck,
                      marginTop: (mobileH * 2) / 100,
                    }}>
                    {Lang_chg.Description[config.language]}
                  </Text>
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                      this.setState({
                        positionArr: this.state.positionArr1,
                        modalBestProfile: true,
                      });
                    }}
                    style={{
                      flexDirection: 'row',
                      width: (mobileW * 85) / 100,
                      alignSelf: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingTop: (mobileW * 1) / 100,
                    }}>
                    <TextInput
                      keyboardType="default"
                      returnKeyType="done"
                      // onChangeText={(txt) => { this.search(txt, 1) }}
                      maxLength={250}
                      style={{
                        width: (mobileW * 80) / 100,
                        color: Colors.black_color,
                        // justifyContent: 'center',
                        paddingLeft: (mobileW * 1.5) / 100,
                        alignSelf: 'center',
                        fontSize: (mobileW * 3.8) / 100,
                        fontFamily: Font.FontMedium,
                        paddingVertical: (mobileW * 2) / 100,
                      }}
                      onChangeText={txt => this.setState({description: txt})}
                      placeholder={Lang_chg.Description[config.language]}
                      placeholderTextColor={Colors.txtintxt_color}
                    />

                    <Image
                      style={{
                        width: (mobileW * 4) / 100,
                        height: (mobileW * 5) / 100,
                        resizeMode: 'contain',
                      }}
                      source={localimag.RightArrow}></Image>
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View>
                </>
              )}
              <Text
                style={{
                  fontFamily: Font.FontBold,
                  fontSize: (mobileW * 4) / 100,
                  color: Colors.lightBlck,
                  marginTop:
                    this.state.project_id == 0 ? (mobileH * 2) / 100 : 0,
                }}>
                {Lang_chg.ContractPeriod[config.language]}
              </Text>
              <Text
                style={{
                  fontFamily: Font.FontBold,
                  fontSize: (mobileW * 4) / 100,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 5) / 100,
                }}>
                {Lang_chg.TransferOwnerAddM[config.language]}
              </Text>
              <Text
                style={{
                  fontFamily: Font.FontBold,
                  fontSize: (mobileW * 4) / 100,
                  color: Colors.lightBlck,
                  marginTop: (mobileW * 5) / 100,
                }}>
                {Lang_chg.Note[config.language]}
              </Text>
            </View>
            <TouchableOpacity
              // onPress={() => {this.setState({sendproposalModal:false}),this.props.navigation.navigate('T_proposals')}}
              onPress={() => this.sendproposal()}
              activeOpacity={0.7}
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: 'center',
                marginBottom: (mobileW * 10) / 100,
                marginTop: (mobileW * 10) / 100,
              }}>
              <LinearGradient
                style={{
                  paddingHorizontal: (mobileW * 2) / 100,
                  alignSelf: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: (mobileW * 8) / 100,
                  width: (mobileW * 90) / 100,
                  paddingVertical: (mobileW * 2.5) / 100,
                  marginTop: (mobileW * 5) / 100,
                  marginBottom: (mobileW * 3) / 100,
                }}
                start={{x: 1, y: 0}}
                end={{x: 1, y: 1}}
                colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                <Text
                  style={{
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.whiteColor,
                  }}>
                  {Lang_chg.Send[config.language]}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }
}

export default T_PlayersDeatil;

const styles = StyleSheet.create({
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

  HeaderImages1: {
    width: (mobileW * 10) / 100,
    height: (mobileW * 10) / 100,
    borderRadius: (mobileW * 5) / 100,
    backgroundColor: 'red',
    borderWidth: (mobileW * 0.4) / 100,
    borderColor: Colors.whiteColor,
  },
  line: {
    width: (mobileW * 100) / 100,
    height: (mobileW * 0.5) / 100,
    backgroundColor: Colors.lightGray,
  },
  listtxt: {
    color: Colors.Grey2,
    fontFamily: Font.FontBold,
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
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    paddingTop: (mobileW * 2) / 100,
    paddingBottom: (mobileW * 2) / 100,
  },
  headingView: {
    width: (mobileW * 100) / 100,
    alignSelf: 'center',
    //backgroundColor:Colors.lightGray,
    backgroundColor: '#EDEDED',
    marginBottom: (mobileW * 3) / 100,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  nameStyle: {
    color: Colors.Grey2,
    fontFamily: Font.FontSemiBold,
    fontSize: (mobileW * 3.5) / 100,
  },
  BottomLine: {
    width: (mobileW * 85) / 100,
    alignSelf: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.black_color,
    marginTop: (mobileH * 0.5) / 100,
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 2.5) / 100,
    // backgroundColor: 'red'
  },
});
