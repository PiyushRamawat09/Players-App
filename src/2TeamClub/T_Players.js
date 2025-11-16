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
import FooterTeam from '../Provider/FooterTeam';
import LinearGradient from 'react-native-linear-gradient';
import HideWithKeyboard from 'react-native-hide-with-keyboard';
import MultiSlider from '@ptomasroos/react-native-multi-slider';

class T_Players extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: 0,
      headerList: [
        {
          id: 0,
          name: Lang_chg.All[config.language],
          name1: Lang_chg.profiles[config.language],
          status: true,
        },
        {
          id: 1,
          name: Lang_chg.open[config.language],
          name1: Lang_chg.profiles[config.language],
          status: false,
        },
      ],

      position_id: '',
      nationality_id: '',
      age: '',
      player_arr: '',
      open_player_arr: '',
      refresh: false,

      modalActualTeam: false,
      search_best_position: '',
      team_id: '',
      search_team: '',
      team: '',
      TeamArr: '',
      TeamArr1: '',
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

      values: [18, 50], //age
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  componentDidMount() {
    consolepro.consolelog('iam  in players tab club side ');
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
      this.setState({
        best_position_id: '',
        nationality_id: '',
        team_id: '',
        age: '',
        best_position: '',
        nationality: '',
        team: '',
      });
      this.getclubPlayers(1, 0);
    });

    this.getclubPlayers(0, 0);
    this.getActualTeamArr();
    this.getpositionArr();
    this.getnationalityArr();
  }

  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };

  getclubPlayers = async (page, filter_status) => {
    let {best_position_id, nationality_id, team_id, age} = this.state;
    consolepro.consolelog({best_position_id, nationality_id, team_id, age});
    let user_id = await localStorage.getItemString('user_id');
    // {{API_URL}}/club_all_player_and_open_profile.php?user_id=4&position_id=2&nationality_id=2&age=22

    if (filter_status == 1) {
      // if (best_position_id == '') {
      //   msgProvider.toast(
      //     msgText.emptypositionsingle[config.language],
      //     'center',
      //   );
      //   return false;
      // }
      // if (team_id == '') {
      //   msgProvider.toast(msgText.emptyteam[config.language], 'center');
      //   return false;
      // }
      // if (nationality_id == '') {
      //   msgProvider.toast(msgText.emptynationality[config.language], 'center');
      //   return false;
      // }
      // if (age.trim() == '') {
      //   msgProvider.toast(msgText.empty_age[config.language], 'center');
      //   return false;
      // }
      // var agevalidation = config.amountvalidation;
      // if (agevalidation.test(age.trim()) !== true) {
      //   msgProvider.toast(msgText.validnumber[config.language], 'center');
      //   return false;
      // }

      let search_for = '';
      if (this.state.tabId == 0) {
        search_for = 1;
      } else {
        search_for = 2;
      }
      url =
        config.baseURL +
        'club_all_player_and_open_profile.php?user_id=' +
        user_id +
        '&club_id=' +
        team_id +
        '&position_id=' +
        this.state.best_position_id +
        '&nationality_id=' +
        this.state.nationality_id +
        '&age=' +
        this.state.values[0] +
        '&max_age=' +
        this.state.values[1] +
        '&filter_id=' +
        search_for;
    } else {
      url =
        config.baseURL +
        'club_all_player_and_open_profile.php?user_id=' +
        user_id;
    }

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, page)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({refresh: false});

          var data = obj.player_arr;
          if (data != 'NA') {
            this.setState({player_arr: data, player_arr1: data});
          } else {
            this.setState({player_arr: 'NA', player_arr1: 'NA'});
          }
          var data = obj.open_player_arr;
          if (data != 'NA') {
            this.setState({open_player_arr: data, open_player_arr1: data});
          } else {
            this.setState({open_player_arr: 'NA', open_player_arr1: 'NA'});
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
      best_position_id: '',
      best_position: '',
      nationality_id: '',
      nationality: '',
      team_id: '',
      team: '',
      age: '',
      filter_status: 0,
    });
    this.getclubPlayers(1, 0);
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
          this.getclubPlayers(1, 0);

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

  // -------------- team start ---------------
  getActualTeamArr = async () => {
    let user_id = await localStorage.getItemString('user_id');
    let url =
      config.baseURL +
      'get_all_clubs.php?user_id=' +
      user_id +
      '&club_name=' +
      '';
    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          var data = obj.club_arr;

          if (data != 'NA') {
            this.setState({TeamArr: data, TeamArr1: data});
          } else {
            this.setState({TeamArr: 'NA', TeamArr1: 'NA'});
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

  selectActualTeam = (item, index) => {
    let data1 = this.state.TeamArr;
    let data2 = this.state.TeamArr1;
    consolepro.consolelog({data1, data2});

    // for (let i = 0; i < data1.length; i++) {
    //     data1[i].status = false
    // }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;

    this.setState({
      TeamArr: data1,
      TeamArr1: data2,
      team_id: data1[index].club_id,
      team: data1[index].name,
    });
    consolepro.consolelog('data222222222222', data2);
    this.setState({modalActualTeam: false});
  };

  _searchactualteam = textToSearch => {
    let {TeamArr} = this.state;
    this.setState({search_team: textToSearch});
    let data1 = this.state.TeamArr1;
    if (data1 != 'NA') {
      consolepro.consolelog('data1', data1);
      if (data1 != 'NA') {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.name.toString().toLowerCase().indexOf(text_data) >= 0;
        });

        if (newData.length > 0) {
          this.setState({TeamArr: newData});
        } else if (newData.length <= 0) {
          this.setState({TeamArr: 'NA'});
        }
      }
    }
  };

  // -------------- team end ---------------
  //    ----------position start-----------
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
      }
    }

    this.setState({
      positionArr: data,
      positionArr1: data,
      best_position_id: best_position_id,
      best_position: best_position_name,
    });
    this.setState({modalBestProfile: false});
  };

  //    ----------position end-----------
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
    });
    setTimeout(() => {
      consolepro.consolelog('nationality_arrrrrr', this.state.nationality_arr);
    }, 500);
    this.setState({modalNationality: false});
  };

  check_nationality = () => {
    let data = this.state.nationality_arr;
    let data1 = this.state.nationality_arr1;
    let nationality_id = this.state.nationality_id;
    consolepro.consolelog({data, nationality_id});

    this.setState({nationality_arr: data1, modalNationality: true});
  };

  _onRefresh = async () => {
    consolepro.consolelog('_onRefresh', '_onRefresh');
    this.setState({refresh: true});
    this.setState({
      best_position_id: '',
      nationality_id: '',
      team_id: '',
      age: '',
      best_position: '',
      nationality: '',
      team: '',
    });
    setTimeout(() => {
      this.getclubPlayers(1, 0);
    }, 500);
  };

  multiSliderAgeChange = values => {
    this.setState({values, age_range: values});
  };

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{flex: 1}}>
          <StatusBar
            hidden={false}
            // backgroundColor={Colors.back_color}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          {/* Header start */}
          <View
            style={{
              backgroundColor: '#f6faf2',
              paddingTop: (mobileH * 2) / 100,
              paddingBottom: (mobileH * 2.5) / 100,
            }}>
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: 'center',
                flexDirection: 'row',
              }}>
              <View
                style={{
                  width: (mobileW * 20) / 100,
                  alignSelf: 'center',
                }}></View>
              <View style={{width: (mobileW * 50) / 100, alignSelf: 'center'}}>
                <Text
                  style={{
                    fontSize: (mobileW * 4.5) / 100,
                    fontFamily: Font.FontBold,
                    color: Colors.black_color,
                    marginTop: (mobileH * 0.5) / 100,
                    textAlign: 'center',
                  }}>
                  {Lang_chg.players[config.language]}
                </Text>
              </View>
              <View style={{width: (mobileW * 18) / 100, alignSelf: 'center'}}>
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate('T_SavedPlayers')
                  }
                  style={{
                    width: (mobileW * 20) / 100,
                    alignSelf: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    backgroundColor: Colors.whiteColor,
                    borderColor: Colors.greentabbottom,
                    borderWidth: 1,
                    marginTop: (mobileW * 1) / 100,
                    borderRadius: (mobileW * 3) / 100,
                    paddingVertical: (mobileW * 0.6) / 100,
                  }}>
                  <View
                    style={{
                      width: (mobileW * 4) / 100,
                      marginLeft: (mobileW * 2.5) / 100,
                    }}>
                    <Image
                      resizeMode="contain"
                      style={{
                        width: (mobileW * 3.2) / 100,
                        height: (mobileW * 3.2) / 100,
                      }}
                      source={localimag.bookmarkgreen}></Image>
                  </View>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.1) / 100,
                      fontFamily: Font.FontBold,
                      color: Colors.black_color,
                      textAlign: 'center',
                    }}>
                    {Lang_chg.saved[config.language]}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          {/* Header end*/}
          {/* line */}
          <View
            style={{
              width: (mobileW * 100) / 100,
              height: (mobileW * 0.5) / 100,
              backgroundColor: Colors.lightGray,
              //   marginTop:mobileW*4/100
            }}></View>
          {/* tab view start */}
          <View>
            <FlatList
              data={this.state.headerList}
              contentContainerStyle={{
                paddingTop: (mobileW * 1) / 100,
                backgroundColor: '#fefefe',
                //    padt: mobileH * 1 / 100,
              }}
              horizontal={true}
              scrollEnabled={false}
              showsHorizontalScrollIndicator={false}
              renderItem={({item, index}) => (
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => {
                    this.getView(item, index);
                  }}
                  style={[
                    {
                      paddingVertical: (mobileH * 2) / 100,
                      width: (mobileW * 50) / 100,
                    },
                    item.status == true
                      ? {
                          borderBottomColor: Colors.greentabbottom,
                          borderBottomWidth: (mobileW * 1) / 100,
                        }
                      : {
                          borderBottomColor: Colors.lightGray,
                          borderBottomWidth: (mobileW * 1) / 100,
                        },
                  ]}>
                  <Text
                    style={{
                      textAlign: 'center',
                      fontFamily: Font.FontSemiBold,
                      color:
                        item.status == true ? Colors.black_color : Colors.Grey2,
                      fontSize: (mobileW * 3.5) / 100,
                    }}
                    numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text
                    style={{
                      textAlign: 'center',
                      fontFamily: Font.FontSemiBold,
                      color:
                        item.status == true ? Colors.black_color : Colors.Grey2,
                      fontSize: (mobileW * 3.5) / 100,
                    }}
                    numberOfLines={1}>
                    {item.name1}
                  </Text>
                </TouchableOpacity>
              )}></FlatList>
          </View>
          {/* tab view end */}
          <View style={{width: (mobileW * 90) / 100, alignSelf: 'center'}}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                this.setState({
                  positionArr: this.state.positionArr1,
                  modalBestProfile: true,
                });
              }}
              style={{
                marginTop: (mobileH * 2) / 100,
                width: (mobileW * 90) / 100,
                flexDirection: 'row',
                borderRadius: (mobileW * 1) / 100,
                borderColor: Colors.Grey2,
                borderWidth: (mobileW * 0.1) / 100,
                paddingVertical: (mobileW * 4) / 100,
                backgroundColor: Colors.whiteColor,
              }}>
              <View
                style={{
                  width: (mobileW * 80) / 100,
                  marginLeft: (mobileW * 2) / 100,
                }}>
                {this.state.best_position == '' ? (
                  <Text
                    style={{
                      color: Colors.placeholder_color,
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontBold,
                    }}>
                    {' '}
                    {Lang_chg.SelectPositionon[config.language]}
                  </Text>
                ) : (
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontBold,
                    }}>
                    {this.state.best_position}
                  </Text>
                )}
              </View>
              <View
                style={{
                  width: (mobileW * 5) / 100,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Image
                  resizeMode="contain"
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    width: (mobileW * 3) / 100,
                    height: (mobileW * 3) / 100,
                  }}
                  source={localimag.RightArrow}></Image>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                this.setState({TeamArr: this.state.TeamArr1});

                this.setState({modalActualTeam: true});
              }}
              style={{
                marginTop: (mobileH * 2) / 100,
                width: (mobileW * 90) / 100,
                flexDirection: 'row',
                borderRadius: (mobileW * 1) / 100,
                borderColor: Colors.Grey2,
                borderWidth: (mobileW * 0.1) / 100,
                paddingVertical: (mobileW * 4) / 100,
                backgroundColor: Colors.whiteColor,
              }}>
              <View
                style={{
                  width: (mobileW * 80) / 100,
                  marginLeft: (mobileW * 2) / 100,
                }}>
                {this.state.team == '' ? (
                  <Text
                    style={{
                      color: Colors.placeholder_color,
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontBold,
                    }}>
                    {' '}
                    {Lang_chg.SelectTeam[config.language]}
                  </Text>
                ) : (
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontBold,
                    }}>
                    {' '}
                    {this.state.team}
                  </Text>
                )}
              </View>
              <View
                style={{
                  width: (mobileW * 5) / 100,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Image
                  resizeMode="contain"
                  style={{
                    paddingHorizontal: (mobileW * 2) / 100,
                    width: (mobileW * 3) / 100,
                    height: (mobileW * 3) / 100,
                  }}
                  source={localimag.RightArrow}></Image>
              </View>
            </TouchableOpacity>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: (mobileW * 90) / 100,
                marginTop: (mobileH * 1.5) / 100,
              }}>
              <TouchableOpacity
                onPress={() => {
                  this.setState({
                    nationality_arr: this.state.nationality_arr1,
                    modalNationality: true,
                  });
                }}
                style={{
                  width: (mobileW * 90) / 100,
                  flexDirection: 'row',
                  // justifyContent: 'space-between',
                  borderRadius: (mobileW * 1) / 100,
                  borderColor: Colors.Grey2,
                  borderWidth: (mobileW * 0.1) / 100,
                  backgroundColor: Colors.whiteColor,
                  paddingVertical: (mobileW * 4) / 100,
                }}>
                <View
                  style={{
                    width: (mobileW * 80) / 100,
                    marginLeft: (mobileW * 2) / 100,
                  }}>
                  {this.state.nationality != '' ? (
                    <Text
                      style={{
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontBold,
                      }}>
                      {' '}
                      {this.state.nationality}
                    </Text>
                  ) : (
                    <Text
                      style={{
                        color: Colors.placeholder_color,
                        fontSize: (mobileW * 3.3) / 100,
                        fontFamily: Font.FontBold,
                      }}>
                      {' '}
                      {Lang_chg.SelectNationality[config.language]}
                    </Text>
                  )}
                </View>
                <View
                  style={{
                    width: (mobileW * 5) / 100,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Image
                    resizeMode="contain"
                    style={{
                      paddingHorizontal: (mobileW * 2) / 100,
                      width: (mobileW * 3) / 100,
                      height: (mobileW * 3) / 100,
                    }}
                    source={localimag.RightArrow}></Image>
                </View>
              </TouchableOpacity>

              {/* <View
                style={{
                  width: (mobileW * 43) / 100,
                  flexDirection: 'row',
                  borderRadius: (mobileW * 1) / 100,
                  borderColor: Colors.Grey2,
                  borderWidth: (mobileW * 0.1) / 100,
                  backgroundColor: Colors.whiteColor,
                  // paddingVertical: mobileW * 4 / 100
                }}>
                <View
                  style={{
                    width: (mobileW * 35) / 100,
                    marginLeft: (mobileW * 2) / 100,
                    justifyContent: 'center',
                  }}>
                  <TextInput
                    style={{
                      color: Colors.black_color,
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontBold,
                    }}
                    maxLength={50}
                    keyboardType={'numeric'}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    placeholderTextColor={Colors.GreyPlaceholder}
                    onChangeText={val => this.setState({age: val})}
                    value={this.state.age}
                    placeholder={Lang_chg.enterAge[config.language]}
                  />
                </View>
              </View> */}
            </View>

            {/* =================Age========= */}

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: (mobileW * 5) / 100,
                width: (mobileW * 90) / 100,
                alignSelf: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.lightBlck,
                }}>
                {Lang_chg.Age[config.language]}
              </Text>

              <Text
                style={{
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.lightBlck,
                }}>
                {this.state.values[0]} - {this.state.values[1] + ' ' + 'Years'}
              </Text>
            </View>

            <View
              style={{
                marginLeft: -6,
                marginRight: -6,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <MultiSlider
                values={[this.state.values[0], this.state.values[1]]}
                sliderLength={(mobileW * 80) / 100}
                onValuesChange={this.multiSliderAgeChange}
                min={18}
                max={50}
                step={1}
                selectedStyle={{
                  backgroundColor: Colors.theme_color,
                  paddingVertical: (mobileW * 0.5) / 100,
                }}
                unselectedStyle={{
                  backgroundColor: '#CACACA',
                  borderRadius: (mobileW * 10) / 100,
                  paddingVertical: (mobileW * 0.5) / 100,
                }}
                markerStyle={{
                  backgroundColor: 'white',
                  elevation: 5,
                  shadowColor: '#000',
                  shadowOffset: {width: 1, height: 1},
                  shadowOpacity: 0.5,
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                }}
                pressedMarkerStyle={{
                  backgroundColor: 'white',
                  borderRadius: (mobileW * 10) / 100,
                }}
              />
            </View>

            {/* ==============================for button search============== */}
            <TouchableOpacity
              onPress={() => this.getclubPlayers(1, 1)}
              activeOpacity={0.7}
              style={{width: (mobileW * 90) / 100}}>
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
                  {Lang_chg.SearchText[config.language]}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <KeyboardAwareScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: (mobileH * 10) / 100,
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
              {/* -----------------Playerslist--------------------- */}
              {this.state.tabId == 0 && (
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {this.state.player_arr != 'NA' ? (
                    <FlatList
                      data={this.state.player_arr}
                      //horizontal={true}
                      numColumns={2}
                      showsHorizontalScrollIndicator={false}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingBottom: (mobileH * 70) / 100,
                      }}
                      renderItem={({item, index}) => (
                        <View
                          style={{
                            width: (mobileW * 45) / 100,
                            alignSelf: 'center',
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          <TouchableOpacity
                            // onPress={()=>this.props.navigation.navigate('T_PlayersDeatil',{"player_id":item.user_id,'project_id':0})}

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
                                    height: (mobileW * 5.5) / 100,
                                    width: (mobileW * 5.5) / 100,
                                  }}
                                  activeOpacity={1}
                                  onPress={() => this.saveplayer(item, index)}>
                                  {item.save_status == 0 ? (
                                    <Image
                                      source={localimag.BookmarkIcon}
                                      style={{
                                        height: (mobileW * 5.5) / 100,
                                        width: (mobileW * 5.5) / 100,
                                        //borderRadius: mobileW * 10 / 100,
                                      }}
                                    />
                                  ) : (
                                    <Image
                                      source={localimag.BookmarkIcon}
                                      style={{
                                        height: (mobileW * 5.5) / 100,
                                        width: (mobileW * 5.5) / 100,
                                        borderRadius: (mobileW * 10) / 100,
                                        tintColor: Colors.greentabbottom,
                                      }}
                                    />
                                  )}
                                </TouchableOpacity>
                              </View>
                              <Image
                                source={{uri: config.img_url + item.image}}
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
                                  fontFamily: Font.FontSemiBold,
                                  color: Colors.theme_color,
                                }}>
                                {item.position_name}
                              </Text>
                              <Image
                                source={{
                                  uri: config.img_url + item.club_image,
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
                        {Lang_chg.nosavedPlayersav[config.language]}
                      </Text>
                    </View>
                  )}
                </View>
              )}
              {this.state.tabId == 1 && (
                <View
                  style={{
                    width: (mobileW * 90) / 100,
                    alignSelf: 'center',
                    marginTop: (mobileW * 5) / 100,
                  }}>
                  {this.state.open_player_arr != 'NA' ? (
                    <FlatList
                      data={this.state.open_player_arr}
                      //horizontal={true}
                      numColumns={2}
                      showsHorizontalScrollIndicator={false}
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingBottom: (mobileH * 70) / 100,
                      }}
                      renderItem={({item, index}) => (
                        <View
                          style={{
                            width: (mobileW * 45) / 100,
                            alignSelf: 'center',
                            marginTop: (mobileW * 2) / 100,
                          }}>
                          <TouchableOpacity
                            activeOpacity={0.8}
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
                            style={styles.RecruiterView}>
                            <View style={styles.RecruiterView1}>
                              <TouchableOpacity
                                onPress={() => this.saveplayer(item, index)}
                                style={{
                                  width: (mobileW * 5) / 100,
                                  alignSelf: 'flex-end',
                                }}>
                                {item.save_statuss == 0 ? (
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
                              <Image
                                source={{uri: config.img_url + item.image}}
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
                              <View
                                style={{
                                  height: (mobileH * 4.5) / 100,
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}>
                                <Text
                                  style={{
                                    textAlign: 'center',
                                    fontSize: (mobileW * 2.8) / 100,
                                    fontFamily: Font.FontRegular,
                                    color: Colors.theme_color,
                                  }}>
                                  {item.position_name}
                                </Text>
                              </View>

                              <Image
                                source={{
                                  uri: config.img_url + item.club_image,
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
                        {Lang_chg.nosavedPlayersav[config.language]}
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </KeyboardAwareScrollView>
          </View>
        </SafeAreaView>
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalActualTeam}
          onRequestClose={() => {
            this.setState({modalActualTeam: false});
          }}>
          <View style={{flex: 1, backgroundColor: Colors.whiteColor}}>
            <SafeAreaView
              style={{flex: 0, backgroundColor: Colors.whiteColor}}
            />
            <StatusBar
              hidden={false}
              backgroundColor={Colors.whiteColor}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />
            <View style={{flex: 1}}>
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
                  onPress={() => this.setState({modalActualTeam: false})}>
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
                    {Lang_chg.ActualTeam[config.language]}
                  </Text>
                </View>
              </View>

              <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  // width: mobileW,
                  // height: mobileH,
                  flex: 1,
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
                    onChangeText={txt => this._searchactualteam(txt)}
                    ref={input => {
                      this.search_team = input;
                    }}
                    placeholder={Lang_chg.SearchText[config.language]}
                    placeholderTextColor={Colors.placeholder_color}></TextInput>
                  <TouchableOpacity
                    onPress={() => {
                      this.search_team.clear(),
                        this.setState({
                          TeamArr: this.state.TeamArr1,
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
                  {this.state.TeamArr != 'NA' ? (
                    <FlatList
                      data={this.state.TeamArr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                        paddingBottom: (mobileH * 5) / 100,
                      }}
                      showsVerticalScrollIndicator={false}
                      renderItem={({item, index}) => (
                        <View>
                          <TouchableOpacity
                            onPress={() => this.selectActualTeam(item, index)}
                            style={{
                              width: (mobileW * 90) / 100,
                              alignSelf: 'center',
                              flexDirection: 'row',
                              alignItems: 'center',
                              paddingVertical: (mobileH * 0.8) / 100,
                              marginTop: (mobileH * 3.5) / 100,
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
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignSelf: 'center',
                                alignItems: 'center',
                                width: (mobileW * 82) / 100,
                              }}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.black_color,
                                  marginLeft: (mobileW * 2.5) / 100,
                                }}>
                                {item.name}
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
                        {Lang_chg.emptyteamarr}
                      </Text>
                    </View>
                  )}
                </View>
              </KeyboardAwareScrollView>
            </View>
          </View>
        </Modal>
        {/* ------------modalBestProfile------------- */}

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
                  onPress={() => this.setState({modalBestProfile: false})}>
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
        {/* ------------modalNationality------------- */}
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
        {/* ============================Footer ====================== */}
        <HideWithKeyboard>
          {/* <View style={{}}> */}
          <FooterTeam
            activepage="T_Players"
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
          {/* </View> */}
        </HideWithKeyboard>
      </View>
    );
  }
}

export default T_Players;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  Check: {
    height: (mobileW * 7) / 100,
    width: (mobileW * 7) / 100,
  },
  BottomLine1: {
    borderBottomWidth: (mobileW * 0.15) / 100,
    borderBottomColor: Colors.black_color,
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
  },
  BottomLine: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.greyColor,
  },
  HeaderImages: {
    width: (mobileW * 7.5) / 100,
    height: (mobileW * 7.5) / 100,
  },
  HeaderImages1: {
    width: (mobileW * 10) / 100,
    height: (mobileW * 10) / 100,
    borderRadius: (mobileW * 5) / 100,
    // backgroundColor: 'red',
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
    fontSize: (mobileW * 4.2) / 100,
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
    // backgroundColor: 'red'
  },
  justifyContentStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    alignItems: 'center',
    width: (mobileW * 90) / 100,
  },

  ViewAlltxt: {
    fontSize: (mobileW * 3.2) / 100,
    fontFamily: Font.FontMedium,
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
    //marginRight: mobileW * 5/ 100,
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
    fontSize: (mobileW * 2) / 100,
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
