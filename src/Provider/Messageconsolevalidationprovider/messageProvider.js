import {Alert, ToastAndroid, Platform} from 'react-native';
import {config} from '../configProvider';
import Toast from 'react-native-simple-toast';
//--------------------------- Message Provider Start -----------------------
class messageFunctionsProviders {
  toast(message, position) {
    if (position == 'center') {
      Toast.showWithGravity(message, Toast.SHORT, Toast.CENTER);
    } else if (position == 'top') {
      Toast.showWithGravity(message, Toast.SHORT, Toast.TOP);
    } else if (position == 'bottom') {
      Toast.showWithGravity(message, Toast.SHORT, Toast.BOTTOM);
    } else if (position == 'long') {
      Toast.showWithGravity(message, Toast.LONG, Toast.CENTER);
    }
  }

  alert(title, message, callback) {
    if (callback === false) {
      Alert.alert(
        title,
        message,
        [
          {
            text: msgTitle.ok[config.language],
          },
        ],
        {cancelable: false},
      );
    } else {
      Alert.alert(
        title,
        message,
        [
          {
            text: msgTitle.ok[config.language],
            onPress: () => callback,
          },
        ],
        {cancelable: false},
      );
    }
  }

  confirm(title, message, callbackOk, callbackCancel) {
    if (callbackCancel === false) {
      Alert.alert(
        title,
        message,
        [
          {
            text: msgTitle.cancel[config.language],
          },
          {
            text: msgTitle.ok[config.language],
            onPress: () => this.btnPageLoginCall(),
          },
        ],
        {cancelable: false},
      );
    } else {
      Alert.alert(
        title,
        message,
        [
          {
            text: msgTitle.cancel[config.language],
            onPress: () => callbackCancel,
          },
          {
            text: msgTitle.ok[config.language],
            onPress: () => callbackOk,
          },
        ],
        {cancelable: false},
      );
    }
  }

  later(title, message, callbackOk, callbackCancel, callbackLater) {
    Alert.alert(
      title,
      message,
      [
        {
          text: 'Ask me later',
          onPress: () => msgTitle.later[config.language],
        },
        {
          text: 'Cancel',
          onPress: () => msgTitle.cancel[config.language],
        },
        {
          text: 'OK',
          onPress: () => msgTitle.ok[config.language],
        },
      ],
      {cancelable: false},
    );
  }
}

//--------------------------- Title Provider Start -----------------------

class messageTitleProvider {
  //----------------- message buttons
  ok = ['Ok', 'Okay', 'Está bem'];
  cancel = ['Cancel', 'Cancelar', 'Cancelar'];
  later = ['Later', 'Más tarde', 'Mais tarde'];

  //--------------- message title
  information = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  alert = ['Alert', 'Alerta', 'Alerta'];
  confirm = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  validation = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  success = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  error = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  response = ['Response', 'Respuesta', 'Resposta'];
  server = ['Connection Error', 'Error de conexión', 'Erro de conexão'];
  internet = ['Connection Error', 'Error de conexión', 'Erro de conexão'];
  deactivate_msg = ['Account deactived'];
  deactivate = [0];
  usernotexit = ['User id does not exist'];
  account_deactivate_title = ['your account deactivated please try again'];
}

//--------------------------- Message Provider Start -----------------------

class messageTextProvider {
  // --------don't not change ---------------//
  loginFirst = ['Please login first', 'التحقق من صحة'];
  networkconnection = [
    'Unable to connect. Please check that you are connected to the Internet and try again.',
    'Unable to connect. Please check that you are connected to the Internet and try again.',
  ];
  servermessage = [
    'An Unexpected error occured , Please try again .If the problem continues , Please do contact us',
    'An Unexpected error occured , Please try again .If the problem continues , Please do contact us',
  ];

  //----config------
  accountDeactivated = [
    'Your account has been deactivated by admin',
    'Your account has been deactivated by admin',
  ];
  //-- login
  emptyEmail = ['Please enter email address', 'Please enter email address'];
  validEmail = [
    'Email address is not correct , please enter a valid email address',
    '',
  ];
  emptyPassword = ['Please enter your password', ''];
  passwordMinLength = [
    'Password cannot be less then 6 characters',
    'Password cannot be less then 6 characters',
  ];
  //--otp
  emptyOtp = ['Please enter OTP'];
  otpMinLength = ['OTP can not be less than 4 digit'];
  //---contact us
  emptyName = ['Please enter your name ', 'Please enter your name '];
  nameMinLength = [
    'Please enter minimum 3 characters',
    'Please enter minimum 3 characters',
  ];
  emptyContactMessage = ['Please enter message'];
  emptyAbout = ['Please enter about'];
  messageMinLength = [
    'Please enter minimum 3 characters',
    'Please enter minimum 3 characters',
  ];

  //--------for chat start----------------//
  emptyReportMessage = ['Please enter report reason'];
  emptyMessage = ['Please enter message'];
  validReportMessage = ['Please enter valid report reason'];
  minimumReportMessage = ['Please enter minimum 3 characters'];
  //--------for chat end----------------//

  //---------for mobile start--------------
  emptyMobile = ['Please enter a mobile number'];
  mobileMaxLength = ['Enter a valid mobile number'];
  mobileMinLength = ['Enter a valid mobile number'];
  validMobile = ['Enter a valid mobile number'];
  //---------for mobile end--------------

  //-------for create password start ------------

  emptyNewPassword = ['Please enter new password'];
  newPasswordMinLength = ['New password cannot be less then 6 characters'];
  emptyConfirmPassword = ['Please enter confirm new password'];
  confirmPasswordMinLength = [
    'Confirm new password cannot be less then 6 characters',
  ];
  passwordNotMatch = ['Password and confirm password fields must be equal'];
  //-------for create password end ------------

  // for change password start--------------
  emptyOldPassword = ['Please Enter Old Password'];
  oldPasswordMaxLength = ['Old Password Too Long'];
  oldPasswordMinLength = [' Old Password Should Be Atleast 6 Digit'];
  // for change password end--------------

  //----for delete start
  emptyDeleteReasonMessage = ['Please enter delete reason'];
  emptycostFee = ['Please enter cost fee'];
  enterMinimumThree = ['Please enter minimum 3 characters'];
  //----for delete end

  //---for signup
  acceptTerms = [
    'Please accept Terms and Conditions and Privacy Policy to continue',
  ];
  emptydob = ['Please select date of birth'];
  emptyprofileimage = ['Please upload your profile picture'];
  emptyimageandvideo = ['Please upload photo or video'];
  emptydivision = ['Please select division'];
  emptybest_profile = ['Please select best_profile'];
  emptybestprofile = ['Please select best profile'];
  emptyskills = ['Please select skills'];
  emptynationality = ['Please select your nationality'];

  emptyweight = ['Please enter weight'];
  emptyheight = ['Please enter height'];
  emptyexperience = ['Please enter years of experience'];
  emptynote = ['Please enter note'];
  emptycostfee = ['Please enter cost fee'];
  emptyposition = ['Please select positions'];
  emptypositionsingle = ['Please select position'];
  emptylanguage = ['Please select language'];
  emptyactualteam = ['Please select actual team'];
  emptyteam = ['Please select team'];
  emptypreviousteam = ['Please select previous team'];
  emptytransferOwner = ['Please enter transfer owner percentage'];
  emptypreviousteam = ['Please select previous team'];
  emptteamdate = ['Please select year'];
  emptydate = ['Please select date'];
  emptytime = ['Please select time'];
  emptyduration = ['Please select duration'];

  emptyinjuries = ['Please enter injuries'];
  emptysergeries = ['Please enter surgeries'];
  emptyalleergies = ['Please enter allergies'];
  emptyothers = ['Please enter others'];
  emptyfield = ['Please enter field'];
  emptylocation = ['Please select location'];
  emptytitle = ['Please enter title'];

  video_len_check = ['Please upload video less then or equal to 10 sec'];
  Startdatemustless = [
    'Please select  start date less than or equal to  end date',
  ];
  Startdatemustlessactual = [
    'Please select actual start date less than or equal to actual end date',
  ];
  Startdatemustlessactualproposal = [
    'Please select from date less than or equal to end date',
  ];
  empty_age = ['Enter your age'];
  empty_position_note = ['Please enter note'];
  empty_project_name = ['Please enter project name'];
  empty_contract_period = ['Please select contract period'];
  empty_candidate = ['Please select candidate'];
  empty_transfer_per = ['Please enter transfer percentage'];
  empty_transfer_price = ['Please enter transfer price'];
  empty_sallery_per = ['Please enter sallery'];
  emptydocument = ['Please upload document'];
  emptyquestion = ['Please enter question'];
  emptyanswer = ['Please enter answers'];
  emptytransferprice = ['Please enter transfer price'];
  emptytysalary = ['Please enter salary'];
  emptytynote = ['Please enter note'];
  information = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  emptyAccountName = ['Please enter account name'];
  emptyAccount = ['Please enter account number'];
  emptyIfsc = ['Please enter ifsc code'];
  addyouraccount = ['Please add your account'];
  emptywithdrawalammount = ['Please enter withdrawal amount'];
  emptydescription = ['Please enter description'];
  empty_plane = ['Please select plane'];
  validcostFee = ['Please enter valid cost fee'];
  validnumber = ['Please enter valid number'];

  pleaseEntervalidTime = ['Selected time cannot be before the current time.'];

  //-----------new message for this project --------------//
}

export const msgText = new messageTextProvider();
export const msgTitle = new messageTitleProvider();
export const msgProvider = new messageFunctionsProviders();
//--------------------------- Message Provider End -----------------------
