import {Alert, ToastAndroid, I18nManager, Platform} from 'react-native';
import {localStorage} from './localStorageProvider';
import {AsyncStorage} from 'react-native';
import {config} from './configProvider';
import RNRestart from 'react-native-restart';
import {consolepro} from './Messageconsolevalidationprovider/Consoleprovider';
global.language_key = 1;
class Language_provider {
  language_get = async () => {
    var item = await localStorage.getItemObject('language');
    console.log('check launguage option', item);

    consolepro.consolelog('is rtl', I18nManager.isRTL);
    consolepro.consolelog('is rtl config', config.textalign);

    if (item != null) {
      console.log('kya bat h developer', config.language);
      config.language = item;
    }
    console.log('language_key123', config.language);
    if (item != null) {
      if (item == 0) {
        config.textalign = 'left';
        config.inverted = false;
      } else {
        config.textalign = 'right';
        config.inverted = true;
      }
    } else {
      I18nManager.forceRTL(false);
      I18nManager.allowRTL(false);
      config.textalign = 'left';
      config.inverted = false;
      localStorage.setItemObject('language', 0);
    }
  };

  language_set = async languagem => {
    console.log('I18nManager.isRTL Developer', I18nManager.isRTL);
    if (languagem == 0) {
      I18nManager.forceRTL(false);
      I18nManager.allowRTL(false);
      config.textalign = 'left';
      config.inverted = false;
      localStorage.setItemObject('language', 0);
      localStorage.removeItem('languagecathc');
      localStorage.removeItem('languagesetenglish');
      config.language = 0;
    } else {
      I18nManager.forceRTL(true);
      I18nManager.allowRTL(true);
      config.textalign = 'right';
      config.inverted = true;
      localStorage.setItemObject('language', 1);
      localStorage.setItemObject('languagecathc', 0);
      config.language = 1;
    }

    setTimeout(() => {
      RNRestart.Restart();
    }, 500);
  };
  // Media option ///////////////////
  MediaCamera = ['Camera', ''];
  Mediagallery = ['Gallery', ''];
  cancelmedia = ['Cancel', ''];

  //-----------not for developer use start ------------------//
  go_back_txt = ['Go back', 'Go back'];
  exit_txt = ['Exit', 'Exit'];
  do_you_want_exit_txt = ['Do you want to exit app', 'Do you want to exit app'];
  do_you_want_goback_txt = ['Do you want to go back', 'Do you want to go back'];
  verify_txt = ['Verify', 'Verify'];
  resend_txt = ['Resend OTP?', ''];
  email_txt = ['Email', 'Email'];
  OTP_txt = ['OTP', 'OTP'];
  Logout_txt = ['Logout', 'Logout'];
  are_you_logout = [
    'Are you sure , you want to logout?',
    'Are you sure , you want to logout?',
  ];
  notification_arr = ['Notification', 'Notification'];
  terms_and_condition_txt = ['Terms & Conditions', 'Terms & Conditions'];
  privacy_policy_txt = ['Privacy Policy', 'Privacy Policy'];
  about_us_txt = ['About Us', 'About Us'];
  delete_account_txt = ['Delete Account', 'حذف الحساب'];
  are_you_sure_delete_txt = ['Are you sure ?', 'هل انت متأكد من حذف الحساب؟'];
  content_not_found = ['Content Not Available', 'Content Not Available'];
  Contactus = ['Contact Us', 'Contact Us'];
  changepassword_txt = ['Change Password', 'Change Password'];
  Setting = ['Setting', 'Setting'];
  notifications = ['Notifications', 'Notifications'];
  rate_app = ['Rate App', 'Rate App'];
  share_app = ['Share App', 'Share App'];
  Logout = ['Logout', 'Logout'];
  Show = ['Show', 'Show'];
  Hide = ['Hide', 'Hide'];

  //--for chat start --------

  online_txt = ['Online'];
  offline_txt = ['Offline'];
  type_something_txt = ['Type Something'];

  //-----------------------chat page-------------------------------//
  chattextinputmessage = ['Message', ''];
  chataction = ['Action', 'Action', ''];
  chatreport = ['Report User', ''];
  chatclear = ['Clear Chat', ''];
  chatcancel = ['Cancel', ''];
  reportmessagepopup = ['Are your sure you want to ? report', ''];
  chatclearpopup = ['Are your sure you to ? clear chat', ''];
  ChooseMedia = ['Choose', ''];
  Confirm = ['Confirm', ''];
  block_permission = ['Are you sure? you want to block this user', ''];
  unblock_permission = ['Are you sure? you want to unblock this user', ''];
  select_option_txt = ['Select Option', ''];
  report_txt = ['Report', ''];
  chats_txt = ['Chats', ''];
  block_txt = ['Block', ''];
  unblock_txt = ['Unblock', ''];
  cancel_txt = ['Cancel', ''];
  submit_txt = ['Submit', ''];
  reason_txt = ['Reason', ''];
  search_here_txt = ['Search here'];
  you_blocked_this_user = ['You Block this person'];
  no_txt = ['No', 'No'];
  yes_txt = ['Yes', 'Yes'];
  //--for chat end --------

  //-------create password start-------------//
  create_password_txt = ['Create Password'];
  //-------create password end -------------//
  //-------Delete Account start-------------//
  delete_acc_txt = ['Delete Account'];
  //-------Delete Account end -------------//
  //-------FAQ's"start-------------//
  faq_txt = ["FAQ's"];
  //-------FAQ's"end -------------//

  //-----------notification start ---------//
  notifications_txt = ['Notifications'];
  clear_all = ['Clear All'];
  info = ['Information'];
  areyousure_txt = ['Are you sure , you want to clear notifications?'];
  //-----------notification end

  //----------signup----------//
  signup_txt = ['Signup'];
  fullname_txt = ['Full Name'];
  EnterFullName = ['Enter Full Name'];
  mobile_no_txt = ['Mobile Number'];
  address_txt = ['Address'];
  pincode_txt = ['Pin Code'];
  cpass_txt = ['Confirm Password'];
  iaccept_txt = ['I accept all'];
  terms_txt = ['Terms & Conditions'];

  and_txt = ['and'];
  Privacy_policy_txt = ['Privacy Policy'];
  you_already_txt = ['You already have an account?'];
  email_txt = ['Email'];
  india_txt = ['India'];
  canada_txt = ['Canada'];
  enter_password = ['Password'];
  login_txt = ['Login'];

  //-----------not for developer use end ------------------//

  WhoAreYou = ['Who are you?'];
  WAY = ['Who you are'];
  WhoAreYouTryingToHire = ['Who are you trying to hire?'];
  SoccerPlayer = ['Soccer Player'];
  TeamClub = ['Team/Club'];
  Recruiter = ['Recruiter'];

  Welcome = ['Welcome!'];
  SignInToContinue = ['Sign In to continue'];
  // --------Login---------
  Email = ['Email'];
  EmailText = ['Enter Email'];
  Name = ['Name'];
  NameText = ['Enter name'];
  Password = ['Password'];
  PasswordText = ['Enter Password'];
  PasswordNewText = ['Enter New Password'];
  PasswordOldText = ['Enter Old Password'];
  PasswordConNewText = ['Enter Confirm New Password'];
  Update = ['Update'];
  Change_Language = ['Change Language'];
  Google = ['Google'];
  Facebook = ['Facebook'];
  Confirm_Password = ['Confirm Password'];
  EnterConfirmPassword = ['Enter Confirm Password'];
  Rember_Me = ['Remember Me'];
  Login = ['Login'];
  SignUp = ['Sign Up'];
  SignIn = ['Sign In'];
  ForgotPassword = ['Forgot Password?'];
  DontAccount = ["Don't have an account?"];
  HaveAccount = ['Already have an account?'];
  OR = ['OR'];
  SocialMediaLogin = ['Social Media Login'];
  CreateAnAccount = ['Create an account'];

  // --------Forgot--------
  ModifyEmail = ['Modify Email'];
  OTPVerification = ['OTP Verification'];
  please_enter_the_4_digit_code = [
    'Please enter the verification code sent to ',
  ];

  NewPassword = ['New Password'];
  ConfirmNewPassword = ['Confirm New Password'];
  EnterNewPassword = ['Enter New Password'];
  EnterConfirmNewPassword = ['Enter Confirm New Password'];
  ResetPassword = ['Reset Password'];

  // ------------STEP 1-----------
  Step1 = ['STEP 1'];
  PersonalDetailsCost = ['Personal Details & Cost Fee'];
  CompleteYourProfile = ['Continue below details to complete your profile'];
  Personal = ['Personal'];
  Career = ['Career'];
  MedicalHistory = ['Medical History'];
  Skills = ['Skills'];
  Images = ['Images'];
  Image_txt = ['Image'];
  video_txt = ['video'];
  UploadeYourPhoto = ['Upload your Photo'];
  UploadProfessionalPhoto = ['Kindly upload your professional photo'];
  DateOfBirth = ['Date of Birth'];
  EnterDateOfBirth = ['Select Date of Birth'];
  Division = ['Division'];
  SelectDivision = ['Select Division'];
  BestProfile = ['Best Profile'];
  SelectBestProfile = ['Select Best Profile'];
  Nationality = ['Nationality'];
  SelectNationality = ['Select Nationality'];
  SelectLocation = ['Select Location'];
  SelectLanguange = ['Select Language'];
  Height = ['Height'];
  EnterHeight = ['Enter Height(ft)'];
  Weight = ['Weight'];
  EnetrWeight = ['Enter Weight(kg)'];
  YearOfExperience = ['Years of Experience'];
  EnterYearOfExperience = ['Enter Years of Experience'];
  SoccerPlayerNotes = ['Soccer Player Notes'];
  EnterNotes = ['Enter Note'];
  EnterNote = ['Enter Note'];
  Continue = ['Continue'];
  SearchText = ['Search'];

  // ------------STEP 2-----------
  Step2 = ['STEP 2'];
  ActualTeam = ['Actual Team'];
  FromDate = ['From Date'];
  ToDate = ['To Date'];
  PreviousTeam = ['Previous Team'];
  SelectTeam = ['Select Team'];
  PositionPlayingField = ['Position On The Playing Field'];
  whatisYourPositionOnField = ['What is Your Position On Field'];
  whyDoYouBelong = ['Why do You Want to Belong to this Team?'];
  DoYouOWn = [
    'Do You Own Your Transfer? How Much Percent does it Belong to You?',
  ];
  CouldYouExplain = [
    'Could You Explain The Current Situation of Your Transfer and Contract?',
  ];
  SelectPosition = ['Select Position'];
  Extra = ['Extra'];
  HaveYou_Nationteam = ['Have you ever been in the National Team?'];
  Yes = ['Yes'];
  No = ['No'];
  EnterOthers = ['Enter Others'];
  EnterNT = ['Enter National Team'];
  Arsenal = ['ARSENAL'];
  Liverpool = ['LIVERPOOL'];

  // ------------STEP 3-----------
  Step3 = ['STEP 3'];
  Step4 = ['STEP 4'];
  Step5 = ['STEP 5'];
  UploadPhotoVideo = ['Upload Photo/Video'];
  AddMore = ['Add More'];
  Title = ['Title'];
  EnterTitle = ['Enter Title'];
  Description = ['Description'];
  EnterDescription = ['Enter Description'];
  Skip = ['Skip'];

  Buy = ['Buy'];
  Subscription = ['Subscription'];
  NotNow = ['Not Now'];
  LoremIpsum = [
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has...',
  ];
  Success = ['Success'];
  ProfileCreatedSuccessfully = ['Profile Created Successfully'];
  SuccesfullyBuySubscription = ['You have successfully buy a subscription'];
  SuccesfullySendProposal = ['You have successfully send a proposal'];
  Done = ['Done'];

  // ------------Home------------
  Clubs = ['Clubs'];
  Club = ['Club'];
  ViewAll = ['View All'];
  Recruiters = ['Recruiters'];
  SendMessage = ['Send Message'];
  RecentProposal = ['Recent Proposals'];
  Spain = ['Spain'];
  OpenToNigotiate = ['Open to Negotiation'];
  Reject = ['Reject'];
  NewsVideos = ['News/Videos'];
  KoloMuaniText = ['Kolo muani on target but frankfurt held by bochum'];
  TheFranceForwordText = [
    'France took an early lead in the fifth minute when full back Theo Hernandez scored an acrobatic goal from a close range. Morocco dominated the possession (more than 60%) in the match but substitute Randal Kolo Muani sealed the game for France with a late goal in the 79th minute.',
  ];
  SearchClubByName = ['Search Club by name'];
  Accept = ['Accept'];
  Accepted = ['Accepted'];
  CounterOffer = ['CounterOffer'];
  HelloMichael = ['first you have to pay the'];
  CostFee = ['Cost Fee'];
  send_Cost_fee = ['Send cost Fee to the club/team & player'];
  you_have_send_Cost_fee = ['You Have Send Cost Fee club/team & Player'];
  you_have_send_Counter_offer = ['You Have Send Counter Offer to Recruiter'];
  send_Counter_offer = ['Club/Team & Player Sent Counter Offer'];
  acceptCounter_offer = ['You Accept Counter Offer'];
  youSendcounterOffer = ['You sent Counter Offer to club/team & Player'];
  yourOfferaccepted = ['Your offer is accepted by club/team & Player'];
  yourcounterOfferaccepted = [
    'Your counter offer is accepted by club/team & Player',
  ];
  Details = ['Details'];
  SoccerPlayerProfile = ['Soccer Player Profile'];
  RejectReason = ['Reject Reason'];
  ReasonForReject = ['Reason For Reject'];
  Reason = ['Reason'];
  Negotiate = ['Negotiate'];
  ContractPeriod = ['Contract Period'];
  CurrentContractPeriod = ['Current Contract Period'];
  TransferOwner = ['Transfer Owner'];
  playerOwnsthePass = [
    'The Player Owns The Pass With The Following Percentage',
  ];
  playerOwnstheTrans = [
    'The Player Owns The Transfer With The Following Percentage',
  ];
  explancurrentSituation = [
    "Explanation of the soccer player's current situation",
  ];
  TransferOwnerAddM = ['Transfer Owner (Add Multiple)'];
  Profile = ['Profile'];
  squad = ['Squad'];
  Send = ['Send'];
  InfoSubmittedByYou = ['Information Submitted by you'];
  AskMoreInformation = ['Ask More Information'];
  AddMoreInformation = ['Add More Information'];
  sendMoreInformation = ['Send More Information'];
  Reason = ['Reason'];

  // ==========29-04-2023==========//
  Filter_txt = ['Filter'];
  selectcity_txt = ['Select City'];
  City_txt = ['City'];
  postion_txt = ['Position on thie playfield'];
  postion = ['Position'];
  Select_postion = ['Select Position'];
  select_position_txt = ['Select Position on the playfield'];
  Country_txt = ['Country'];
  SelectCountry_txt = ['Select Country'];
  TeamClubName_txt = ['Team/Club Name'];
  selectTeamClub_txt = ['Select Team/Club Name'];
  OpentoNewOpportunity = ['Open to New Opportunity'];
  NewsVideo = ['News/Video'];
  Statistics = ['Statistics'];
  AddNewsVideo = ['Add News/Video'];
  AddNewsAVideo = ['Add News & Video'];
  Genrel = ['General'];
  Career = ['Career'];
  InfoSubmittedByYou = ['Information Submitted by you'];
  AskMoreInformation = ['Ask More Information'];
  meeting_request = ['Meeting Request'];
  Proposals = ['Proposals'];
  Proposals_By = ['Proposals by\nClub/Team'];
  ProposalsBy = ['Proposals by'];
  Proposals_byme = ['Proposals By\nme'];
  Proposals_by_recuiters = ['Proposals By\nRecruiters'];
  Detail = ['Detail'];
  Atlético_Madrid = ['Atlético  Madrid'];
  Goalkeeper = ['Goalkeeper'];
  Spain = ['Spain'];
  Information = ['Information Submitted by you'];
  Alex_James = ['Alex James, 20'];
  German = ['German'];
  Contract_Period = ['Contract Period'];
  Jun = ['21-Jun-20 to 25-Jul-23'];
  Transfer_Owner = ['Transfer Owner'];
  Transfer40 = ['40%'];
  Ask_more_information = ['Ask more information'];
  TransferPrice = ['Transfer Price'];
  TransferPercentage = ['Transfer Percentage'];
  enter_Percentage = ['Enter Percentage'];
  Enter_TransferPrice = ['Enter Transfer Price'];
  Salary_How = ['Salary - How much the soccer player wants to earn'];
  Enter_Salary_How = ['Enter Transfer Percentage'];
  Note = ['Note'];
  DescribeYourCurrentsitu = ['Describe Your Current Situation'];
  addMoreInfoN = [
    'Add More Information If You Beleive is Necessary (Optional)',
  ];
  additionalInfo = ['Additional Information'];
  anythingElse = ['Anything else would you like to share?'];
  Reschedule_reason = ['Reschedule Reason'];
  Send = ['Send'];
  enter_salary_txt = ['Enter salary'];

  openToNewOpertunity = ['Open To New Opportunity'];
  newsvideo = ['News/Video'];
  statistics = ['Statistics'];
  enter_statistics = ['Enter Statistics'];
  general = ['General'];
  career = ['Career'];
  mediaclHistory = ['Medical History'];
  skills = ['Skills'];
  settings = ['Settings'];
  edit_txt = ['Edit'];
  edit_profile_txt = ['Edit Profile'];
  editSkils_txt = ['Edit Skills'];
  editmedical_txt = ['Edit Medical History'];
  edit_general_txt = ['Edit General'];
  edit_career_txt = ['Edit Career'];
  add_newsVideo = ['Add News/Video'];
  lorem_txt = [
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.",
  ];
  Messages = ['Messages'];
  total_performence = ['Total Performance'];
  assists = ['Assists'];
  Goals = ['Goals'];
  shots = ['Shots'];
  Appearances = ['Appearances'];
  goal_Saved = ['Goal Saved'];
  maximum_speed = ['Maximum Speed'];
  dis_covered = ['Distance Covered'];
  birthday = ['Birthday'];
  NationalTeam = ['National Team'];
  others = ['Others'];
  other = ['Other'];
  injuries = ['Injuries'];
  surgeries = ['Surgeries'];
  allergies = ['Allergies'];
  SubscriptionHistory = ['Subscription History'];
  PaymentHistory = ['Payment History'];
  enterInjuries = ['Enter Injuries'];
  oldPass = ['Old Password'];
  active = ['Active'];
  expired = ['Expired'];
  cancleSubscription = ['Cancel Subscription'];
  month = ['Month'];
  customerName = ['Customer Name'];
  createdOn = ['Created On'];
  Purchased_On = ['Purchased On'];
  renewaldate = ['Renewal Date'];
  enterName = ['Enter Name'];
  enteremail = ['Enter Email'];
  enterMobileNumber = ['Enter Mobile Number'];
  entermsg = ['Enter Message'];
  message = ['Message'];
  sendproposal = ['Send Proposal'];
  openProfile = ['Open Profile'];
  openProfiles = ['Open Profiles'];
  job = ['Jobs'];
  founded = ['Founded'];
  clubColors = ['Club Colors'];
  stadium = ['Stadium'];
  capacity = ['Capacity'];
  opened = ['Opened'];
  location = ['Location'];
  navigate = ['Navigate'];
  Contact = ['Contact'];
  Phone = ['Phone'];
  Website = ['Website'];
  SocialMedia = ['Social Media'];
  Instagram = ['Instagram'];
  Twitter = ['Twitter'];
  sendRequest = ['Send Request'];
  recomendedPlayers = ['Recommended Players'];
  recomendedRecuriters = ['Recommended Recruiters'];
  searchrecuriters = ['Search Recruiter'];
  searchClubs = ['Search Club'];
  searchClub = ['Search Club'];
  searchPlayer = ['Search Player'];
  sendCounter_offer = ['Send a Counteroffer'];
  scheduledOtherTime = ['Scheduled Other Time'];
  doller = ['$'];
  players = ['Players'];
  player = ['Player'];
  saved = ['Saved'];
  All = ['All'];
  SelectPositionon = ['Select Position on the playing Field'];

  enterAge = ['Enter Age'];
  Age = ['Age'];
  profiles = ['Profiles'];
  profile = ['Profile'];
  open = ['Open'];
  me = ['me'];
  you_have_received_a = ['You have received a response from player'];
  Pending = ['Pending'];
  viewProfiles = ['View Profiles'];
  viewRequests = ['View Requests'];
  ProposalDetail = ['Proposal Detail'];
  ProposalRequest = ['Proposals Request'];
  createQue = ['Create Questions'];
  AddQue = ['Add Questions'];
  expectedSalary = ['Expected Salary'];
  moreInfo = ['More Information Submitted by Player'];
  moreInfoByYou = ['More Information Submitted by You'];
  infoSubmitted = ['Information Submitted by Player'];
  que = ['Questions'];
  schedule_a_Meeting = ['Schedule a Meeting'];
  scheduled_Meeting = ['Scheduled Meeting'];
  schedule_Meeting = ['Schedule Meeting'];
  meetingScheduledOn = ['Your Meeting is Scheduled on'];
  scheduled = ['Scheduled'];
  scheduledDate = ['Scheduled Date'];
  scheduledTime = ['Scheduled Time'];
  SelectDate = ['Select Date'];
  SelectTime = ['Select Time'];
  SelectPlayer = ['Select Player'];
  SendOffer = ['Sent Offer'];
  Sent_txt = ['Sent'];
  Send_txt = ['Send'];
  offerSendByMe = ['Offer Sent by Me'];
  offerSendByTeamClub = ['Offer Sent by Team/Club'];
  offerSendByClub = ['Offer Sent by Club'];
  offerSendByPlayer = ['Offer Sent by Player'];
  offerSubmittedByYou = ['Offer Submmitted by You'];
  rejectedByPlayer = ['Rejected by Player'];
  scheduleAnotherMeet = ['Schedule Another Meeting'];
  markAsOpenProfile = ['Mark as Open Profile'];
  defense = ['Defense'];
  midfield = ['Midfield'];
  Forward = ['Forward'];
  Headcoach = ['Headcoach'];
  addJobs = ['Add Jobs'];
  addJob_txt = ['Add Job'];
  search = ['Search'];
  enterCostFee = ['Enter Cost Fee'];
  about = ['About'];
  aboutyou = ['About You'];
  enter_about = ['Enter About'];
  searchPlayers = ['Search Players'];
  searchPlayer = ['Search Player'];
  Myproject = ['My Projects'];
  are_you_sure_send_to_open_txt = [
    'Are you sure you want to send this profile to open profile',
  ];
  create_new_project = ['Create New Project'];
  UpdatedPhoto = ['Updated Photo'];
  R_MyEarnings = ['My Earnings'];
  total_earning = ['Total Earning'];
  amount_transferd = ['Transferred Amount'];
  transaction_id = ['Transaction ID'];
  avail_amount = ['Available Amount'];
  withdrawal_amount = ['Withdrawal Amount'];
  dateAndTime = ['Date & Time'];
  project_name = ['Project Name'];
  project_detail = ['Project Details'];
  project_des = ['Project Description'];
  enter_project_name = ['Enter Project Name'];
  enter_project_des = ['Enter Project Description'];
  Create = ['Create'];
  search_Candidate = ['Search Candidate'];
  selected_Candidate = ['Selected Candidate'];
  sent_proposals = ['Sent Proposals'];
  reset_txt = ['Reset'];
  saveToPipeline = ['Save To Pipeline'];
  change_status_txt = ['Change Status'];
  contacted_txt = ['Contacted'];
  accepeted_txt = ['Accepeted'];
  Rejected_txt = ['Rejected'];
  savedToPipeline = ['Saved To Pipeline'];
  Hide = ['Hide'];
  request = ['Requests'];
  Enter_Answers = ['Enter Answers'];
  Hired = ['Hired'];
  add = ['Add'];
  update_password = ['Update Password'];
  reasonForReject = ['Reason For Reject'];
  emptyOtp = ['Please enter OTP'];
  otpMinLength = ['OTP can not be less than 4 digit'];
  nonationality = ['No nationality available'];
  nolangugae = ['No langugage available'];
  emptyteamarr = ['No team available'];
  no_division = ['No division available'];
  no_best_profile = ['No best profile available'];
  language = ['Language'];
  search_location = ['Search Location'];
  novideos = ['No news/video available'];
  nojobs = ['No jobs available'];
  noopenprofile = ['No open profile available'];
  foundedin = ['Founded in'];
  // Media option ///////////////////
  //MediaCamera = ['Camera', ''];
  // Mediagallery = ['Gallery', ''];
  videofromgallery = ['Video from gallery', ''];
  videofromcamera = ['Video from camera', ''];
  Photofromgallery = ['Photo from gallery', ''];
  Photofromcamera = ['Photo from camera', ''];
  cancelmedia = ['Cancel', ''];
  empthynotif = ['No notifications available', ''];
  emptypaymentH = ['No payment history available', ''];
  empthyclub = ['No clubs available', ''];
  empthyrecruiter = ['No recruiters available', ''];
  emptypraposal = ['No proposals available', ''];
  emptysquad = ['No squad available', ''];
  otpresendSuccess = ['Otp resent successfully', ''];
  noproposal = ['No proposal available', ''];
  norecommended = ['No recommended players available', ''];
  nosavedPlayers = ['No saved players available', ''];
  nosavedPlayersav = ['No players available', ''];
  nosavedclubs = ['No saved clubs available', ''];
  norecommendrecruiter = ['No recommended recruiters available', ''];
  Favorites_txt = ['Favourites', ''];
  select_country_txt = ['Select Country', ''];
  add_card_txt = ['Add Card', ''];
  slelectduration_txt = ['Select Duration', ''];
  projects_txt = ['Projects', ''];
  no_projects_txt = ['No projects available', ''];
  no_proposal_txt = ['No proposal available', ''];
  sub_by_player = ['Information submitted by player', ''];
  selecetd_txt = ['Selected', ''];
  selecetd_player_txt = ['Selected player', ''];
  answer_the_question_txt = ['Answer the questions', ''];

  contine_txt = ['Continue', 'Continue'];
  yourCard_txt = ['+ Your Card'];
  payment_processing_txt = ['Payment processing', ''];
  AddCard_txt = ['Manage card'];
  earning_history_txt = ['Earning History'];
  withdrawal_history_txt = ['Withdrawal History'];
  WithrawlRequest_txt = ['Withdrawal Request'];
  yourAccount_txt = ['+ Your account'];
  txt_account_no = ['Account No.', ''];
  txt_routing_no = ['Routing No.', ''];
  txt_ifsc_code = ['Ifsc Code', ''];
  sendSmall_txt = ['Send'];
  usernotexit = ['User not exist', ''];
  enter_withdrawal_amount = ['Enter withdrawal amount', ''];
  info = ['Information'];
  add_account = ['Add Bank Account'];
  edit_account = ['Edit Bank Account'];
  enter_account_no = ['Enter Account No'];
  enter_ifsc_code = ['Enter IFSC Code'];
  enter_withdrawal_ammount = ['Enter Withdrawal Amount'];
  total_payable_am_txt = ['Total Payable Amount'];
  account_name_txt = ['Account Name'];
  enter_account_name_txt = ['Enter Account Name'];
  enter_counter_offer_txt = ['Enter Counter Offer'];
  enter_cost_fee_txt = ['Enter Cost Fee'];
  opened_txt = ['Opened'];
  counter_offer_txt = ['Counter Offer'];
  no_subscription_txt = ['Subscription not available'];
  pay_cost_fee_txt = ['Pay Cost Fee'];
  no_earning_history = ['Earning history not available'];
  no_withdrawal_history = ['Withdrawal history not available'];
  completed_txt = ['Completed'];
  pending_txt = ['Pending'];
  reject_txt = ['Reject'];
  information = ['Information'];
  addMultiple = ['Add Multiple'];
  enter_location_txt = ['Please enter location'];
  receiveFollowingInfo = ['You Will Receive The Following Information'];
  herecanCreate = [
    'Here You Can Create Question for The Soccer Player/You Can Include More Than 1 Question With The (+) Sign',
  ];
  sendMessageToSoccerPlayer = ['Send a message to the soccer player'];
  enterMessage_txt = ['Enter Message'];
  youWillrecievetheFollowingInformation = [
    'You will receive the following information:',
  ];
}
export const Lang_chg = new Language_provider();
