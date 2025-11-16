import React, { Component } from 'react';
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
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Footer from '../Provider/Footer';
import LinearGradient from 'react-native-linear-gradient';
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
import MultiSlider from '@ptomasroos/react-native-multi-slider';
global.date_1 = new Date();
export default class AddJobs extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      club_arr: '',
      refresh: false,
      search_name: '',
      user_id: '',
      isFilter: false,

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
      // ------division------------
      modalDivision: false,
      search_division: '',
      division_id: '',
      division: '',
      division_arr: '',
      division_arr1: '',
      // ---------team-------------
      modalActualTeam: false,
      search_best_position: '',
      team_id: '',
      search_team: '',
      team: '',
      TeamArr: '',
      TeamArr1: '',
      age: '',

      // ------------date picker----
      selectedClosingTime: new Date(),
      // row_date: global.default,
      row_date: new Date(),
      row_date1: new Date(),
      showStartDate: '',
      selectStartDate: '',
      date_for: 0,
      showEndDate: '',
      selectEndDate: '',
      description: '',
      values: [18, 50], //age
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  async componentDidMount() {
    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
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
      async () => { },
    );

    this.getdivisionArr();
    this.getActualTeamArr();
    this.getpositionArr();
    this.getnationalityArr();
  }

  handleBackPress = () => {
    return true;
  };

  add_jobs = async () => {
    let {
      team,
      team_id,
      division_id,
      best_position_id,
      nationality_id,
      age,
      showEndDate,
      selectEndDate,
      showStartDate,
      selectStartDate,
      description,
    } = this.state;
    consolepro.consolelog({
      team,
      team_id,
      division_id,
      best_position_id,
      nationality_id,
      age,
      showEndDate,
      selectEndDate,
      showStartDate,
      selectStartDate,
      description,
    });

    let result = await localStorage.getItemString('user_id');
    let user_id_get = '';
    if (result != null) {
      user_id_get = result;
      this.setState({ user_id: result });
    }
    let url = '';
    if (best_position_id == '') {
      msgProvider.toast(msgText.emptypositionsingle[config.language], 'center');
      return false;
    }
    // if (nationality_id == '') {
    //   msgProvider.toast(msgText.emptynationality[config.language], 'center');
    //   return false;
    // }

    // if (age == '') {
    //   msgProvider.toast(msgText.empty_age[config.language], 'center');
    //   return false;
    // }
    // if (showStartDate == '' || showEndDate == '') {
    //   msgProvider.toast(msgText.emptyduration[config.language], 'center');
    //   return false;
    // }
    if (description.trim() == '') {
      msgProvider.toast(msgText.emptyMessage[config.language], 'center');
      return false;
    }

    url = config.baseURL + 'club_add_jobs.php';

    var data = new FormData();
    data.append('user_id', user_id_get);
    data.append('position_id', best_position_id);
    if (nationality_id) {
      data.append('nationality_id', nationality_id);
    }

    if (selectStartDate) {
      data.append('from_date', selectStartDate);
    }

    if (selectEndDate) {
      data.append('to_date', selectEndDate);
    }

    data.append('age', this.state.values[0]);
    data.append('max_age', this.state.values[1]);
    data.append('project_description', description); //0=admin,1=player,2=club,3=recuriter,4=subadmin

    consolepro.consolelog('url', url);
    consolepro.consolelog('data', data);
    // return false;
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          this.setState({ refresh: false });
          this.props.navigation.goBack();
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

  // -------------date of birth-------------------
  _closeDatePicker = () => {
    this.DatePicker1.close();
  };

  _closeDatePicker1 = () => {
    this.DatePicker2.close();
  };

  Select_start_date_check = async date => {
    var d = new Date(this.state.row_date);
    if (d != '') {
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var y = d.getFullYear();
      var date = d.getDate();
      m1 = month[m1];
      if (m.toString().length == 1) {
        m = '0' + m;
      }
      if (date.toString().length == 1) {
        date = '0' + date;
      }
      var fulldate = date + '/' + m + '/' + y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + '-' + m + '-' + date;
    } else {
      let d = new Date();
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var y = d.getFullYear();
      var date = d.getDate();
      m1 = month[m1];
      if (m.toString().length == 1) {
        m = '0' + m;
      }
      if (date.toString().length == 1) {
        date = '0' + date;
      }
      var fulldate = date + '/' + m + '/' + y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + '-' + m + '-' + date;
    }
    consolepro.consolelog({ fulldate, fulldate1 });

    this.setState({
      showStartDate: fulldate,
      selectStartDate: fulldate1,
    });

    this.DatePicker1.close();
  };

  setstartDate = d => {
    this.setState({ row_date: d });
  };

  Select_end_date_check = async date => {
    var d = new Date(this.state.row_date1);
    if (d != '') {
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var y = d.getFullYear();
      var date = d.getDate();
      m1 = month[m1];
      if (m.toString().length == 1) {
        m = '0' + m;
      }
      if (date.toString().length == 1) {
        date = '0' + date;
      }
      var fulldate = date + '/' + m + '/' + y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + '-' + m + '-' + date;
    } else {
      let d = new Date();
      var m = d.getMonth() + 1;
      var m1 = d.getMonth();
      var y = d.getFullYear();
      var date = d.getDate();
      m1 = month[m1];
      if (m.toString().length == 1) {
        m = '0' + m;
      }
      if (date.toString().length == 1) {
        date = '0' + date;
      }
      var fulldate = date + '/' + m + '/' + y;
      // var fulldate = m1 + ' ' + date + ', ' + y;
      var fulldate1 = y + '-' + m + '-' + date;
    }
    consolepro.consolelog({ fulldate, fulldate1 });

    this.setState({
      showEndDate: fulldate,
      selectEndDate: fulldate1,
    });

    this.DatePicker2.close();
  };

  setendDate = d => {
    this.setState({ row_date1: d });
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
            this.setState({ TeamArr: data, TeamArr1: data });
          } else {
            this.setState({ TeamArr: 'NA', TeamArr1: 'NA' });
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
    consolepro.consolelog({ data1, data2 });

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
    this.setState({ modalActualTeam: false });
  };

  _searchactualteam = textToSearch => {
    let { TeamArr } = this.state;
    this.setState({ search_team: textToSearch });
    let data1 = this.state.TeamArr1;
    if (data1 != 'NA') {
      consolepro.consolelog('data1', data1);
      if (data1 != 'NA') {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.name.toString().toLowerCase().indexOf(text_data) >= 0;
        });

        if (newData.length > 0) {
          this.setState({ TeamArr: newData });
        } else if (newData.length <= 0) {
          this.setState({ TeamArr: 'NA' });
        }
      }
    }
  };

  //    ----------position start-----------
  // ------------------------best profile------------------
  getpositionArr = async () => {
    let url =
      config.baseURL +
      'best_profile_position.php?user_id=' +
      this.state.user_id;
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
            this.setState({ positionArr: 'NA', positionArr1: 'NA' });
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
    this.setState({ modalBestProfile: false });
  };
  //    ----------position end-----------
  getnationalityArr = async () => {
    let url =
      config.baseURL + 'get_nationality.php?user_id=' + this.state.user_id;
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
            this.setState({ nationality_arr: 'NA', nationality_arr1: 'NA' });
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
    let { nationality_arr } = this.state;
    this.setState({ search_nationality: textToSearch });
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
          this.setState({ nationality_arr: newData });
        } else if (newData.length <= 0) {
          this.setState({ nationality_arr: 'NA' });
        }
      }
    }
  };
  selectNationality = (item, index) => {
    let data1 = this.state.nationality_arr;
    let data2 = this.state.nationality_arr1;
    consolepro.consolelog({ data1, data2 });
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
    this.setState({ modalNationality: false });
  };
  check_nationality = () => {
    let data = this.state.nationality_arr;
    let data1 = this.state.nationality_arr1;
    let nationality_id = this.state.nationality_id;
    consolepro.consolelog({ data, nationality_id });

    this.setState({ nationality_arr: data1, modalNationality: true });
  };
  _onRefresh = async () => {
    this.setState({ refresh: true });
    this.setState({ search_name: '' });
    setTimeout(() => {
      this.getClubs(1, 0);
    }, 500);
  };

  // -------------------------division-------------------
  // ------------------------division------------------
  getdivisionArr = async () => {
    let url = config.baseURL + 'get_division.php?user_id=' + this.state.user_id;
    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          consolepro.consolelog('obj', obj);
          var data = obj.division_arr;
          if (data != 'NA') {
            this.setState({
              division_arr: obj.division_arr,
              division_arr1: obj.division_arr,
            });
          } else {
            this.setState({ division_arr: 'NA', division_arr1: 'NA' });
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
  selectDivision = (item, index) => {
    let data1 = this.state.division_arr;
    let data2 = this.state.division_arr1;
    let division = '';
    let division_id = '';

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;

    this.setState({
      division_arr: data1,
      division_arr1: data2,
      division_id: data1[index].division_id,
      division: data1[index].division,
    });
    this.setState({ modalDivision: false });
  };
  resetfilter = async () => {
    localStorage.removeItem('playerClubFilter');
    this.props.navigation.goBack();
  };

  multiSliderAgeChange = values => {
    this.setState({ values, age_range: values });
  };

  render() {
    return (
      <View style={{ flex: 1 }}>
        <SafeAreaView style={{ backgroundColor: Colors.theme_color }}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.theme_color}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          <RBSheet
            ref={ref => {
              this.DatePicker1 = ref;
            }}
            height={300}
            openDuration={200}
            closeDuration={200}
            customStyles={{
              container: {},
            }}>
            <View
              style={{
                backgroundColor: Colors.theme_color,
                paddingLeft: 20,
                paddingRight: 20,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: 'center',
                }}
                onPress={() => {
                  this._closeDatePicker();
                }}>
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}>
                  Close
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: 'center',
                }}
                onPress={() => {
                  this.Select_start_date_check();
                }}>
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <DatePicker
                textColor={Colors.black_color}
                date={new Date(this.state.row_date)}
                onDateChange={date => this.setstartDate(date)}
                mode="date"
                minimumDate={new Date()}
                theme="auto"
              />
            </View>
          </RBSheet>

          <RBSheet
            ref={ref => {
              this.DatePicker2 = ref;
            }}
            height={300}
            openDuration={200}
            closeDuration={200}
            customStyles={{
              container: {},
            }}>
            <View
              style={{
                backgroundColor: Colors.theme_color,
                paddingLeft: 20,
                paddingRight: 20,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: 'center',
                }}
                onPress={() => {
                  this._closeDatePicker1();
                }}>
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}>
                  Close
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  paddingVertical: (mobileH * 3) / 100,
                  alignItems: 'center',
                }}
                onPress={() => {
                  this.Select_end_date_check();
                }}>
                <Text
                  style={{
                    color: Colors.white_color,
                    fontFamily: Font.FontBold,
                  }}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <DatePicker
                textColor={Colors.black_color}
                date={new Date(this.state.row_date1)}
                onDateChange={date => this.setendDate(date)}
                mode="date"
                minimumDate={new Date()}
                theme="auto"
              />
            </View>
          </RBSheet>
          <View
            style={{
              backgroundColor: Colors.whiteColor,
              height: (mobileH * 9) / 100,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: mobileW,
            }}>
            <TouchableOpacity
              style={{
                width: (mobileW * 8) / 100,
                height: (mobileW * 7) / 100,
                alignItems: 'center',
                justifyContent: 'center',
                left: (mobileW * 2) / 100,
              }}
              onPress={() => this.props.navigation.goBack()}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5) / 100,
                  height: (mobileW * 5) / 100,
                }}
                source={localimag.BackArrow}></Image>
            </TouchableOpacity>

            <View
              style={{
                // width: mobileW * 85 / 100,
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.black_color,
                  marginRight: (mobileW * 5) / 100,
                }}>
                {Lang_chg.addJob_txt[config.language]}
              </Text>
            </View>
            <View></View>
          </View>

          <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{}}
            keyboardShouldPersistTaps="handled">
            <View
              style={{
                width: mobileW,
                height: mobileH,
                alignItems: 'center',
                backgroundColor: Colors.whiteColor,
              }}>
              {/* ===================postion============== */}
              <Text style={styles.textHadingStyle}>
                {Lang_chg.postion_txt[config.language]}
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
                  width: (mobileW * 93) / 100,
                  alignSelf: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                  right: (mobileW * 2) / 100,
                  paddingTop: (mobileW * 2) / 100,
                }}>
                <View style={{}}>
                  <Image
                    style={styles.iconStyle}
                    source={localimag.SoccerPlayer}></Image>
                </View>
                {this.state.best_position == '' ? (
                  <Text
                    style={{
                      width: (mobileW * 79) / 100,
                      color: Colors.Grey1,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: 'center',
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      paddingVertical: (mobileW * 3.3) / 100,
                    }}>
                    {Lang_chg.select_position_txt[config.language]}
                  </Text>
                ) : (
                  <Text
                    style={{
                      width: (mobileW * 79) / 100,
                      color: Colors.black_color,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: 'center',
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      paddingVertical: (mobileW * 3.3) / 100,
                    }}>
                    {this.state.best_position}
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
              {/* =================country========= */}
              <Text style={styles.textHadingStyle}>
                {Lang_chg.Nationality[config.language]}
              </Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => this.check_nationality()}
                style={{
                  flexDirection: 'row',
                  width: (mobileW * 93) / 100,
                  alignSelf: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                  right: (mobileW * 2) / 100,
                  paddingTop: (mobileW * 2) / 100,
                }}>
                <View style={{}}>
                  <Image
                    style={styles.iconStyle}
                    source={localimag.flagicon}></Image>
                </View>
                {this.state.nationality == '' ? (
                  <Text
                    style={{
                      width: (mobileW * 79) / 100,
                      color: Colors.Grey1,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: 'center',
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      paddingVertical: (mobileW * 3.3) / 100,
                    }}>
                    {Lang_chg.SelectNationality[config.language]}
                  </Text>
                ) : (
                  <Text
                    style={{
                      width: (mobileW * 79) / 100,
                      color: Colors.black_color,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: 'center',
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      paddingVertical: (mobileW * 3.3) / 100,
                    }}>
                    {this.state.nationality}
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
                  {this.state.values[0]} -{' '}
                  {this.state.values[1] + ' ' + 'Years'}
                </Text>
              </View>

              {/* <View
                style={{
                  flexDirection: 'row',
                  width: (mobileW * 93) / 100,
                  alignSelf: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                  right: (mobileW * 2) / 100,
                  paddingTop: (mobileW * 2) / 100,
                }}>
                <View style={{}}>
                  <Image
                    style={styles.iconStyle}
                    source={localimag.SoccerPlayer}></Image>
                </View>

                <TextInput
                  style={{
                    width: (mobileW * 79) / 100,
                    color: Colors.black_color,
                    // justifyContent: 'center',
                    paddingLeft: (mobileW * 1.5) / 100,
                    alignSelf: 'center',
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontMedium,
                    paddingVertical: (mobileW * 3.3) / 100,
                  }}
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  placeholderTextColor={Colors.Grey1}
                  onChangeText={val => this.setState({age: val})}
                  value={this.state.age}
                  placeholder={Lang_chg.enterAge[config.language]}
                />
                <Image
                  style={{
                    width: (mobileW * 4) / 100,
                    height: (mobileW * 5) / 100,
                    resizeMode: 'contain',
                  }}
                  source={localimag.RightArrow}></Image>
              </View> */}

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
                    shadowOffset: { width: 1, height: 1 },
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
              <View style={styles.BottomLine}></View>

              {/* ---------------select duration-------- */}

              <Text style={styles.textHadingStyle}>
                {Lang_chg.Contract_Period[config.language]}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  width: (mobileW * 90) / 100,
                  alignSelf: 'center',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View
                  style={{
                    width: (mobileW * 43.5) / 100,
                    marginTop: (mobileH * 2.5) / 100,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Keyboard.dismiss(),
                        this.setState({ date_for: 1 }),
                        this.DatePicker1.open();
                    }}
                    style={styles.ViewText1}>
                    <View style={{ width: '6%' }}>
                      <Image
                        style={styles.image}
                        source={localimag.CalenderIcon}></Image>
                    </View>
                    {this.state.showStartDate == '' ? (
                      <Text
                        style={[
                          styles.TextInputStyle,
                          { width: (mobileW * 29) / 100 },
                        ]}>
                        {Lang_chg.FromDate[config.language]}
                      </Text>
                    ) : (
                      <Text
                        style={[
                          styles.TextInputStyle,
                          {
                            color: Colors.black_color,
                            width: (mobileW * 29) / 100,
                          },
                        ]}>
                        {this.state.showStartDate}
                      </Text>
                    )}
                    <Image
                      style={styles.ArrowStyle}
                      source={localimag.DownArrow}></Image>
                  </TouchableOpacity>
                  <View
                    style={[
                      styles.BottomLine,
                      { width: (mobileW * 43) / 100 },
                    ]}></View>
                </View>

                <View
                  style={{
                    width: (mobileW * 43.5) / 100,
                    marginTop: (mobileH * 2.5) / 100,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      Keyboard.dismiss(),
                        this.setState({ date_for: 2 }),
                        this.DatePicker2.open();
                    }}
                    style={styles.ViewText1}>
                    <View style={{ width: '6%' }}>
                      <Image
                        style={styles.image}
                        source={localimag.CalenderIcon}></Image>
                    </View>
                    {this.state.showEndDate == '' ? (
                      <Text
                        style={[
                          styles.TextInputStyle,
                          { width: (mobileW * 29) / 100 },
                        ]}>
                        {Lang_chg.ToDate[config.language]}
                      </Text>
                    ) : (
                      <Text
                        style={[
                          styles.TextInputStyle,
                          {
                            color: Colors.black_color,
                            width: (mobileW * 29) / 100,
                          },
                        ]}>
                        {this.state.showEndDate}
                      </Text>
                    )}
                    <Image
                      style={styles.ArrowStyle}
                      source={localimag.DownArrow}></Image>
                  </TouchableOpacity>
                  <View
                    style={[
                      styles.BottomLine,
                      { width: (mobileW * 43) / 100 },
                    ]}></View>
                </View>
              </View>

              {/* ----------------------description--------------- */}
              <Text style={styles.textHadingStyle}>
                {Lang_chg.Description[config.language]}
              </Text>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  width: (mobileW * 93) / 100,
                  alignSelf: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                  right: (mobileW * 2) / 100,
                  paddingTop: (mobileW * 2) / 100,
                }}>
                <View style={{ justifyContent: 'flex-start' }}>
                  <Image
                    style={styles.iconStyle}
                    source={localimag.NotePen}></Image>
                </View>

                <TextInput
                  style={{
                    width: (mobileW * 79) / 100,
                    color: Colors.black_color,
                    // justifyContent: 'center',
                    paddingLeft: (mobileW * 1.5) / 100,
                    alignSelf: 'center',
                    fontSize: (mobileW * 3.5) / 100,
                    fontFamily: Font.FontMedium,
                    paddingVertical: (mobileW * 3.3) / 100,
                  }}
                  multiline={true}
                  //   onSubmitEditing={() => { Keyboard.dismiss() }}
                  placeholderTextColor={Colors.Grey1}
                  onChangeText={val => this.setState({ description: val })}
                  value={this.state.description}
                  placeholder={Lang_chg.EnterDescription[config.language]}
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

              {/* ----------button---------- */}
              <View
                style={{
                  alignItems: 'center',
                  alignSelf: 'center',
                  marginTop: (mobileH * 4) / 100,
                }}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    this.add_jobs();
                  }}>
                  <LinearGradient
                    style={styles.LinearButton}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                    <Text style={styles.Buttontxt}>
                      {' '}
                      {Lang_chg.addJob_txt[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAwareScrollView>
        </SafeAreaView>
        {/* ------------modalBestProfile------------- */}

        <Modal
          animationType="slide"
          transparent
          visible={this.state.modalBestProfile}
          onRequestClose={() => {
            this.setState({ modalBestProfile: false });
          }}>
          <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white_color }}>
            <StatusBar
              hidden={false}
              backgroundColor={Colors.white_color}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />

            <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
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
                  onPress={() => this.setState({ modalBestProfile: false })}>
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
                    renderItem={({ item, index }) => (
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
            this.setState({ modalNationality: false });
          }}>
          <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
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
                  onPress={() => this.setState({ modalNationality: false })}>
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
                      style={{ width: 15, height: 15, resizeMode: 'contain' }}
                      source={localimag.gray_cancel}></Image>
                  </TouchableOpacity>
                </View>

                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: 'center' }}>
                  {this.state.nationality_arr != 'NA' ? (
                    <FlatList
                      data={this.state.nationality_arr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({ item, index }) => {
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
                                source={{ uri: config.img_url + item.image }}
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
        {/* -------------------------------division modal---------------------- */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalDivision}
          onRequestClose={() => {
            this.setState({ modalDivision: false });
          }}>
          <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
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
                  onPress={() => this.setState({ modalDivision: false })}>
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
                    {Lang_chg.Division[config.language]}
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
                  style={{ width: (mobileW * 90) / 100, alignSelf: 'center' }}>
                  {this.state.division_arr != 'NA' ? (
                    <FlatList
                      data={this.state.division_arr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                      }}
                      renderItem={({ item, index }) => (
                        <View>
                          <TouchableOpacity
                            onPress={() => this.selectDivision(item, index)}
                            style={styles.ComomFlexDirection}>
                            {/* <Image source={{ uri: config.img_url + item.image }}
                                resizeMode='contain'
                                style={{ height: mobileW * 6 / 100,
                                width: mobileW * 6 / 100,}}
                              /> */}
                            <View style={styles.justifyContentStyle}>
                              <Text
                                style={{
                                  fontSize: (mobileW * 3.5) / 100,
                                  fontFamily: Font.FontRegular,
                                  color: Colors.black_color,
                                  marginLeft: (mobileW * 2.5) / 100,
                                }}>
                                {item.division}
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
                        {Lang_chg.no_division}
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
          transparent={true}
          visible={this.state.modalActualTeam}
          onRequestClose={() => {
            this.setState({ modalActualTeam: false });
          }}>
          <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <SafeAreaView
              style={{ flex: 0, backgroundColor: Colors.whiteColor }}
            />
            <StatusBar
              hidden={false}
              backgroundColor={Colors.whiteColor}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />
            <View style={{ flex: 1 }}>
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
                  onPress={() => this.setState({ modalActualTeam: false })}>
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
                      style={{ width: 15, height: 15, resizeMode: 'contain' }}
                      source={localimag.gray_cancel}></Image>
                  </TouchableOpacity>
                </View>

                <View
                  style={{ width: (mobileW * 90) / 100, alignSelf: 'center' }}>
                  {this.state.TeamArr != 'NA' ? (
                    <FlatList
                      data={this.state.TeamArr}
                      contentContainerStyle={{
                        marginBottom: (mobileH * 5) / 100,
                        paddingBottom: (mobileH * 5) / 100,
                      }}
                      showsVerticalScrollIndicator={false}
                      renderItem={({ item, index }) => (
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
                              source={{ uri: config.img_url + item.image }}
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
      </View>
    );
  }
}

const styles = StyleSheet.create({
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
    height: (mobileW * 40) / 100,
    width: (mobileW * 27) / 100,
    borderRadius: (mobileW * 1.5) / 100,
    marginRight: (mobileW * 2.2) / 100,
  },
  iconStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: 'contain',
  },
  textHadingStyle: {
    width: (mobileW * 90) / 100,
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.lightBlck,
    marginTop: (mobileW * 5) / 100,
  },

  SearchInput: {
    color: Colors.black_color,
    width: (mobileW * 75) / 100,
    fontSize: (mobileW * 3.75) / 100,
    fontFamily: Font.FontMedium,
  },

  SearchIconStyle: {
    paddingHorizontal: (mobileW * 6) / 100,
    width: (mobileW * 6) / 100,
    height: (mobileW * 6) / 100,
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
  BottomLine: {
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    borderBottomWidth: 0.4,
    borderBottomColor: Colors.black_color,
    marginTop: (mobileH * 0.2) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 8) / 100,
  },
  TextInputStyle: {
    width: (mobileW * 78) / 100,
    color: Colors.GreyPlaceholder,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: 'center',
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 3.3) / 100,
  },
  ViewText: {
    flexDirection: 'row',
    width: (mobileW * 90) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
    marginTop: (mobileH * 2) / 100,
  },
  image: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: 'contain',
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
});
