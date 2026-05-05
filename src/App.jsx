// import { useState, useMemo, useEffect, useRef } from "react";
// import {
//   ResponsiveContainer,
//   AreaChart,
//   Area,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   ComposedChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
// } from "recharts";
// import {
//   Factory,
//   Activity,
//   AlertTriangle,
//   Filter,
//   Gauge,
//   Flame,
//   BarChart3,
//   Target,
//   Layers,
//   Cpu,
//   Users,
//   AlertCircle,
//   Sigma,
// } from "lucide-react";

// const DATA = {
//   months: [
//     "Apr-25",
//     "May-25",
//     "Jun-25",
//     "Jul-25",
//     "Aug-25",
//     "Sep-25",
//     "Oct-25",
//     "Nov-25",
//     "Dec-25",
//     "Jan-26",
//     "Feb-26",
//     "Mar-26",
//   ],
//   monthsLong: [
//     "April 2025",
//     "May 2025",
//     "June 2025",
//     "July 2025",
//     "August 2025",
//     "September 2025",
//     "October 2025",
//     "November 2025",
//     "December 2025",
//     "January 2026",
//     "February 2026",
//     "March 2026",
//   ],
//   eafs: ["Common", "EAF1", "EAF2", "EAF3", "EAF4"],
//   agencies: [
//     "Billet_Caster",
//     "CSP_Caster",
//     "CSP_Mill",
//     "Crane",
//     "Electrical",
//     "External",
//     "Mechanical",
//     "No Delay",
//     "Operations",
//     "Planned_Shutdown",
//     "Quality_Lab",
//     "Refractory",
//   ],
//   delayCodes: [
//     "Arm Movement Problem",
//     "BF-HM_Temperature_Low",
//     "BF-HM_delay_due_to_Loco_Breakdown",
//     "BF-High_Silicon",
//     "BF-Shutdown",
//     "BF-Torpedo_Tilting_problem",
//     "BF-Torpedo_Trip",
//     "BF-Waiting_for_HM",
//     "Billet_DSL",
//     "Breakdown",
//     "COBBLE_IN_MILL",
//     "CSP_Power_Failure",
//     "Capsule_not_available",
//     "Caster1-Abort",
//     "Caster1-Breakout",
//     "Caster1-Mould_change",
//     "Caster1-Normal_Sequence_break",
//     "Caster1-Segment_1_change",
//     "Caster1-Segment_2&3_change",
//     "Caster2-Abort",
//     "Caster2-Breakout",
//     "Caster2-Mould_change",
//     "Caster2-Normal_Sequence_break",
//     "Caster2-Segment1_change",
//     "Caster2-Segment2&3_change",
//     "Caster_General Maintenance",
//     "Charging_Delay",
//     "Chiller Plant",
//     "Chute_Jam",
//     "Civil",
//     "Cojet_Panel_water_leakage",
//     "Coke_Injection_system",
//     "Copper_Pad_leakage",
//     "Crane_101",
//     "Crane_102",
//     "Crane_103",
//     "Crane_201",
//     "Crane_202",
//     "Crane_203",
//     "Crane_204",
//     "Crane_401",
//     "Crane_402",
//     "Crane_403",
//     "Crane_404",
//     "Crane_Engaged",
//     "DRI-quality_poor",
//     "DRIVE_FAULT",
//     "DRIVE_FAULT_IN_COILER",
//     "Decarburization",
//     "Delta_change",
//     "Dephosporization",
//     "Duct_line_leakage",
//     "EAF-1/2_Oxy_KT",
//     "EAF-3/4 Oxy KT",
//     "EAF-Bumper",
//     "EAF-C.KT",
//     "EAF-Communication",
//     "EAF-Consent",
//     "EAF-EBT",
//     "EAF-Electrode_1/2/3",
//     "EAF-FIT",
//     "EAF-Flow switch",
//     "EAF-HMT",
//     "EAF-HRR",
//     "EAF-Hydraulic",
//     "EAF-Inclinometer",
//     "EAF-LTC",
//     "EAF-Lance",
//     "EAF-Launder_Car",
//     "EAF-Mast/Arm-1/2/3",
//     "EAF-PLC",
//     "EAF-Pressure_switch",
//     "EAF-RMHS",
//     "EAF-RTD",
//     "EAF-Roof",
//     "EAF-Rotating chute",
//     "EAF-Sample missing",
//     "EAF-Sample report delay",
//     "EAF-Secondary",
//     "EAF-Secondary_bus_tube",
//     "EAF-Suction",
//     "EAF-TDR",
//     "EAF-Tilting",
//     "EAF-Trafo",
//     "EAF-VCB",
//     "EAF-WCC",
//     "EAF_DSL",
//     "EAF_Logistics",
//     "EBT Jam",
//     "EBT_&_bricks_repair",
//     "EBT_Filling",
//     "EBT_FlapperClosing",
//     "EBT_HousingJam",
//     "EBT_Jam Lancing",
//     "EBT_NotFreeOpening",
//     "EBT_Puncture",
//     "EBT_Repair",
//     "EBT_TopHoleCleaning",
//     "EBT_flapper_adjustment",
//     "Electrode_Breakage",
//     "Electrode_Change",
//     "Electrode_Gantry",
//     "Electrode_StickerClean",
//     "Electrode_adjustment",
//     "FTP,IDFAN-1/2/3",
//     "Fettling",
//     "Fume_Extraction_system",
//     "Furnace_Inspection",
//     "Furnace_tilter_problem",
//     "Gunning",
//     "HM_LadleMouthJam",
//     "HM_PouringDelay",
//     "HYDRAULIC_LEAKAGE_IN_MILL",
//     "Hot_metal_ladle_tilter",
//     "Hot_metal_transfer_car",
//     "Hotmetal_DSL",
//     "Hydraulic_System",
//     "LRF Operation",
//     "LRF-Breakdown",
//     "LRF-LTC",
//     "LRF-Mech",
//     "LRF_DSL",
//     "Ladle_Centering_Problem",
//     "Launder_refractory_change",
//     "Launder_unavailable",
//     "Launder_unavailable_due_to_platform",
//     "Lime_plant-Hopper_Jam_due_to_Over_Size_Lime",
//     "Lime_plant-Lime_Shortage",
//     "Lime_plant-Poor_quality_of_lime",
//     "Material-handling-Hopper_&_Chute",
//     "Mill-Shutdown",
//     "Mix_Gas_Plant-LPG_Pressure_Drop",
//     "Monthly_Shutdown",
//     "Not_ready",
//     "Oxygen plant-O2_Pressure_low",
//     "Oxygen_Injection_system",
//     "Oxygen_plant-Argon_Pressure_drop",
//     "PPC-Billet_Heat_Not_Planned",
//     "PPC-CSP_Backlog_Due_To_Narrow_Section",
//     "PPC-LRF_Heat_Not_Planned",
//     "PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)",
//     "Pneumatic_system",
//     "Power plant-Insufficient_power",
//     "Power_plant-130_MW_Generation_drop",
//     "Power_plant-MD_Occured",
//     "Power_plant-MRSS_Breaker_trip",
//     "Power_plant-Power_Failure",
//     "Power_plant-SVC_Trip_from_MRSS",
//     "Power_plant-SVC_Trip_from_switchyard",
//     "Pre_mature_failure",
//     "Roof_Jam",
//     "Roof_TrackJam",
//     "STRAND_CALIBRATION_PROBLEM",
//     "Septro_breakdown",
//     "Shell Top/ Roof/ Delta/ Elbow Cleaning",
//     "Shell_Assembly",
//     "Shell_Change",
//     "Slagdoor_Cleaning",
//     "Slagdoor_Lancing",
//     "Slagpit_Cleaning",
//     "Soaking",
//     "Spectro_breakdown",
//     "Steel_ladle_delay",
//     "Tapping_TrackJam",
//     "Top_Pouring",
//     "Torpedo-1/2",
//     "Unspecified",
//     "Water_Cooled-Roof_&_Elbow",
//   ],
//   reasons: [
//     "037 & 039 Belt Trip",
//     "1 No ARM  Less Gap So Electrode Charging Delay",
//     "1 No Arm Less Gap",
//     "100% Weighment So HM Delay",
//     "100% Weightment So HM Delay",
//     "13 Ladle in Circulation So Tapping Ladle Delay",
//     "14 Ladle Circulation & Lip Jam Cleaning",
//     "15 No Ladle Jam So Top Pouring",
//     "17 No Ladle Arm Hook Repairing",
//     "2 Ladle Purging Fail & 2 Ladle Plug Change & also ladle Jam Removing",
//     "3 No. Stand Caster Running",
//     "3 Stand Not Ready",
//     "3 Stand Running",
//     "3 Stand Running So Ladle Delay",
//     "3 Strand Running",
//     "3 number HM Trolley B/D",
//     "3- Stand Running",
//     "3rd  Stand Not Ready",
//     "5 MT Hook Trip",
//     "80T Not Working",
//     "ALL Three Arm Not Getting Down",
//     "ARM#2 Stuck So Manual Operate By Mechanical",
//     "ARM#3 Declamping Problem",
//     "ARM#3 Electroade Slip",
//     "ARM#3 Spark So FC Hold",
//     "ARM#3 UP Down Problem",
//     "ARM#3 UP Down Problem & During Arcing Electrode #3 Copper Pad Spark",
//     "ARM-1 Regulation Hose Changed",
//     "ARM-2 Sparked So FC Stopped",
//     "After Electrode Adjust Spark In Copper Pad",
//     "After Shell Change 1st Heat Process Delay",
//     "After Tapping FC Movement Problem",
//     "After Tapping Furnace Not Tilt Towords Tapping Side",
//     "All Coject Off",
//     "All Coject Stopped",
//     "All Cojet Stop",
//     "All Coke Injection System Not Running",
//     "All Coke Jam",
//     "All Coke Not Working",
//     "All Crane Engaged In EAF#1 For Shell Change",
//     "All Electrode Cooling Ring Line Flushing & Line Welding Work",
//     "All Limit Of Taping Desk Missing",
//     "All PC Stop",
//     "All System Stop",
//     "All Three Cojet Stop",
//     "All-3 Cojet Off",
//     "Angle Problem",
//     "Angle Sence Problem",
//     "Anglometer Not Working",
//     "Anglometer Problem",
//     "Angulation Problem",
//     "Anti Closing Problem",
//     "Anti Collision & Top Pouring",
//     "Anti Collision Alarm So LT Triping",
//     "Arm Fasten Outlet Hose Change",
//     "Arm No#3 Holder Sparked",
//     "Arm#1 CU Pad Spark",
//     "Arm#1 Fastening Hose Change",
//     "Arm#1 Not Going Down",
//     "Arm#2 Electrode Addition Problem",
//     "Arm#2 Mast Flange Bolt Tighting",
//     "Arm#3 Clamping Problem",
//     "Arm#3 Cooling Ring Air Flushing Work",
//     "Arm#3 Cooling Ring Hose Change",
//     "Arm#3 Cu Pad Spark",
//     "Arm#3 Electrode Spark",
//     "Arm-1 Fastning Cooling Hose Changed",
//     "Arm-1 Mast Cooling Hose Change",
//     "Arm-1 spark so cleaning done",
//     "Arm-3 Spark So Cleaning",
//     "Autocomond Did Not Work",
//     "B-3 WCC Cable Bolt Broken",
//     "BF High Silicon",
//     "BF High Silicon So Process Delay",
//     "BF High Silicon So Top Pouring",
//     "BF S/D So Wait For HM",
//     "BF Shutdown",
//     "BF Torpedo Tilting Problem",
//     "BF#1 S/D",
//     "BF#1 Shutdown",
//     "BF#1 Shutdown So HM Shortage",
//     "BF#2 S/D",
//     "BF#2 Shutdown",
//     "BF#2 Shutdown So FC Under Maintnance",
//     "BF-1 Shutdown So Roof Cooling Hose Change",
//     "BF-2 S/D So HM Delay",
//     "BF-2 Shut Down",
//     "BF-HM_Temperature_Low",
//     "BF-High_Silicon",
//     "Back Limit & Roof In Problem",
//     "Back Limit Consent Not Achived",
//     "Back Limit Consent not Obtained",
//     "Back Limit Problem Due to Manual Tilting Done & EBT Jam",
//     "Back Tilting Done With c Crane",
//     "Back Tilting Problem",
//     "Bag House DP High",
//     "Bag House Inlet Pressure Drop",
//     "Bag House Pressure Increase",
//     "Basket Charge Not Open",
//     "Basket Has been Not Properly Open So Power On Delay",
//     "Basket No-6 Not Open",
//     "Basket Not Ready",
//     "Bay Panel & Roof Leakage",
//     "Bay Panel Cleaning Done",
//     "Bay Panel Clear Due to Chute Jam",
//     "Bay Panel Leakge Inspection done",
//     "Bay Pannel Change",
//     "Bay Pannel Cleaning",
//     "Bay Pannel Jam Cleaning",
//     "Bay Pannel Platform Broken",
//     "Bay panel displaced so tilting problem",
//     "Belt 37&39 Trip",
//     "Belt On Emergency So Feeding Stop",
//     "Belt Trip",
//     "Belt stopped",
//     "Billet Caster 3-Stand Running",
//     "Billet Caster B/D",
//     "Billet Caster B/D Due to TNC",
//     "Billet Caster B/D M/W Roof Cooling Hose Change",
//     "Billet Caster B/D So Tapping Ladle Delay",
//     "Billet Caster Backlog & 9 Heat at LRF Bay",
//     "Billet Caster Breakdown",
//     "Billet Caster Breakout",
//     "Billet Caster Not Ready",
//     "Billet Caster Not Ready Due To Gear Box Problem",
//     "Billet Caster Not Ready Due To Roller Problem",
//     "Billet Caster Not Ready M/W Electrode Change",
//     "Billet Caster Not Ready So Ladle Delay",
//     "Billet Caster Not Ready So Ladle delay",
//     "Billet Caster Not Ready So Roof Cleaning Done Due To Back Log",
//     "Billet Caster Not Redy",
//     "Billet Caster Not Start & CSP Running with Low Speed Structure Grade",
//     "Billet Caster Not ready",
//     "Billet Caster Not ready So Tapping Ladle delay",
//     "Billet Caster One Stand B/D",
//     "Billet Caster One Stand Stop So Heat Return",
//     "Billet Caster Run in 2 Stand",
//     "Billet Caster Running With 2 Stand So ladle delay",
//     "Billet Caster Running With 3 Stand So Ladle Delay",
//     "Billet Caster Section Change",
//     "Billet Caster Stand#1 Not Running",
//     "Billet Caster Stand#2 B/D",
//     "Billet Caster U/D So FC Handover To MMD For Cooling Ring Work, Roof Welding & Fettling Done",
//     "Billet Caster Under Maintenance",
//     "Billet Caster Under Section Change",
//     "Billet Caster Under Section Changed",
//     "Billet Caster-3 Stand Running So Backlog",
//     "Billet Cater Strating Delay",
//     "Billet DSL Trip",
//     "Billet Heat Planned So Tapping Ladle delay",
//     "Billet Heat Planning",
//     "Billet Heat Planning So Addition Delay",
//     "Billet Heat Planning So Tapping ladle Delay",
//     "Billet Lead heat",
//     "Billet Planning So FC Hold",
//     "Billet caster not ready",
//     "Blast Furnace Torpedo Trip",
//     "Blast Furnace#1 S/D",
//     "Blast Furnace#1 S/D So HM Delay",
//     "Blast Furnace#1 Shut Down",
//     "Blast Furnace#1 Shutdown",
//     "Blast Furnace#2 B/D",
//     "Blast Furnace#2 B/D M/W Shell Change",
//     "Blast Furnace#2 S/D",
//     "Block & Burner# 3 Changed",
//     "Block Problem and Cojet#3 Leakage",
//     "Bobcut Stuck In Taping Pit",
//     "Boiling Occurred",
//     "Both CSP Got Mature One by One",
//     "Both CSP Mill Problem",
//     "Both CSP Mill Stop",
//     "Both CSP Slow Due to High Maganese Grade Running",
//     "Both CSP Speed Slow",
//     "Both CSP Start Delay",
//     "Both CSP Stop",
//     "Both CSP Stop Due To Cobble In Mill",
//     "Both CSP Stop Due To Cobble In Mill M/W EBT Repaired",
//     "Both CSP Stop Due To Mill Problem",
//     "Both CSP Stop Due to Heavy Camber Problem",
//     "Both CSP Taken S/D   M/W Roof Welding Done",
//     "Both CSP Taken S/D So FC Hold",
//     "Both Caster Breakout",
//     "Both Caster Breakout So Planned For Shell Change.",
//     "Both Caster Face BOPS Problem So FC Hold",
//     "Both Caster Mature",
//     "Both Caster Mature One By One",
//     "Both Caster Not Started",
//     "Both Caster Slow Speed So Tapping Ladle Delay",
//     "Both Caster Speed Slow Due To Abnormal Bops",
//     "Both Caster Speed Slow Due To Abnormal Bops So Planned For Delta Change",
//     "Both Caster Stop",
//     "Both Caster Stop Due To Cobble In Mill",
//     "Both Caster Stop Due To Mill Problem",
//     "Both Caster Stop Due to Cobble in Mill",
//     "Both Caster Stop Due to High Pressure Hydraulic Trip",
//     "Both Caster Stop Due to Mill Problem",
//     "Both Caster Stop Due to Power Fail",
//     "Both Catser Mature",
//     "Both Coke Injector Stop Due To FC Hold",
//     "Both Coke Injector not working",
//     "Both Coke Jam",
//     "Both Coke Not Working",
//     "Both Coke System Not Working",
//     "Both Crane Engage",
//     "Both Crane Engage EAF-2",
//     "Both Crane Engage EAF-4",
//     "Both Crane Engage In EAF#2",
//     "Both Crane Engage In EAF-1",
//     "Both Crane Engage In EAF-4",
//     "Both Crane Engage In FC-4 Fettling",
//     "Both Crane Engage at EAF-1",
//     "Both Crane Engage at EAF-2",
//     "Both Crane Engage in EAF#4",
//     "Both Crane Engaged For Shell Change",
//     "Both Crane Engaged In EAF#3",
//     "Both Crane Engaged In FC-1 For Electrode Change",
//     "Both Crane Engaged In FC-1 For HM Pouring",
//     "Both Crane Engaged In FC-2",
//     "Both Crane Engaged at EAF#3",
//     "Both Crane Engaged at EAF#3 Electrode Change",
//     "Both Crane Engaged at FC#1",
//     "Both Crane Engaged at FC#1 for Shell Change",
//     "Both Crane Engaged at FC#2",
//     "Both Crane Engaged at FC#4",
//     "Both Crane Engaged for Shell Change",
//     "Both Crane Engaged in EAF#2",
//     "Both Crane Engaged in EAF-3",
//     "Both Crane Engaged in FC#1",
//     "Both Crane Engaged in FC#3 Shell Change Activity",
//     "Both Crane LT Trip",
//     "Both Crane engage in EAF-2 Electrode Change",
//     "Both Crane engage in EAF-3",
//     "Both FC Parallel Tap",
//     "Both FC Start So Power On delay",
//     "Both FC Tap",
//     "Both FC Tap Same & Electrode Change",
//     "Both FC Tap Same Time",
//     "Both FC Tap Same time",
//     "Both FC Tap same Time",
//     "Both FC tapped same time",
//     "Both Fc Tap",
//     "Both Fc Tap So Crane Engaged",
//     "Both FcTap Same Time",
//     "Both KT Jam  So FC Hold",
//     "Both KT Not Working",
//     "Both LRF#3&4 B/D",
//     "Both Ladle Top Pouring",
//     "Both Ladle Top Pouring Due to Ladle Lip Jam",
//     "BothFC Tap Same Time",
//     "Bottom Shell Red Hot So Shell Change & Roof Change",
//     "Bottom Temperature RTD Malfunction",
//     "Bottom Temperature RTD Problem",
//     "Breaker Consent Not Obtained",
//     "Breaker Not Ready",
//     "Breaker Not ready",
//     "Breaker Off",
//     "Breaker Problem",
//     "Breaker Trip",
//     "Breaker Trip So Power On Delay",
//     "Breaker tripped",
//     "Bricks Found In Hopper So Chute jam",
//     "Bricks Found In Lower Chute So Chute Jam",
//     "Bucket Decycle Broken",
//     "Bucket Opening Problem Due To Skull Stuck In Bucket",
//     "Bumper Alignment Problem",
//     "Bumper Area Cleaning",
//     "Bumper Lock & Unlock Problem",
//     "Bumper Lock Issue",
//     "Bumper Lock Limit Not Settling",
//     "Bumper Lock Limit Problem",
//     "Bumper Lock Problem",
//     "Bumper Lock Shaft Change",
//     "Bumper Lock Unlock Hose Change",
//     "Bumper Lock Unlock Hydraulic Cylinder Broken",
//     "Bumper Lock Unlock Problem",
//     "Bumper Lock unlock Problem",
//     "Bumper Over Travel Restrictions Stopper Welding",
//     "Bumper Packing Done",
//     "Bumper Plate Packing Done Due to Roof Movement Problem",
//     "Bumper Proxy Welding",
//     "Bumper Shaft Locking Flange Got Broken So Welding Done",
//     "Bumper Striker Problem",
//     "Bumper Striker Welding",
//     "Bumper Unlock Problem",
//     "Bumper Unlock problem",
//     "Bumper Welding Done",
//     "Bumper lock Unlock Problem",
//     "Bumper unlock Problem",
//     "Bumpher pin damaged",
//     "Burner Fixed",
//     "Bus Tube Cooling Alram",
//     "Bus Tube Leakage Arresting",
//     "C Panel Welding",
//     "COBBLE_IN_MILL",
//     "CSP B/D Due to Pump Change By Electrical",
//     "CSP Back Log",
//     "CSP Backlog",
//     "CSP Backlog M/W EBT Cover Jam Cleaning Done",
//     "CSP Backlog So Tapping Ladle delay",
//     "CSP Backlog Waiting For Tapping Ladle",
//     "CSP Mill Back Log",
//     "CSP Mill Problem",
//     "CSP Mill Problem M/W Fettling Done",
//     "CSP Mill Problem So Ladle Delay",
//     "CSP Narrow Section",
//     "CSP Running Slow As Per Planning",
//     "CSP Running Slow Due To Single Coiler",
//     "CSP Running Slow So Tapping Ladle Delay",
//     "CSP Segment Coupling Problem",
//     "CSP Speed Low",
//     "CSP Speed Reduce Due to Leakage in Mill So Ladle Delay",
//     "CSP Speed Slow",
//     "CSP Speed Slow So Ladle Delay",
//     "CSP Stop Due To Cobble In Mill",
//     "CSP Stop Due to Stopper Rising Problem",
//     "CSP backlog due to cobble in mill",
//     "CSP#1 BreakOut",
//     "CSP#1 Mature",
//     "CSP#1 Stop Due To Heat Lifting Delay , LRF#1 Trolly Not Coming Out",
//     "CSP#1 Stop For Heat Due To Crane#401 Hanger Stuck In Ladle#7 Tunnion",
//     "CSP#2 Late Start",
//     "CSP#2 Mould Oscillator Hydraulic Trip",
//     "CSP#2 Stop Due To FC-1 & 2 Low Speed",
//     "CSP-1 Abort",
//     "CSP-1 Backlog",
//     "CSP-1 Breakout",
//     "CSP-1 Cast Abort",
//     "CSP-1 Mature",
//     "CSP-1 Mature So Ladle delay",
//     "CSP-1 Mould Change",
//     "CSP-1 Mould Oscillator Problem",
//     "CSP-1 Sequence Break Due to Low Temprature",
//     "CSP-1 Stop",
//     "CSP-1 Stop Due To Ladle Lancing Problem",
//     "CSP-1 Stop Due To Torret Rotation Problem",
//     "CSP-1 Stop Due ro Mill Problem",
//     "CSP-1 Stop Due to Ladle Not Open",
//     "CSP-2 Backlog Due to Main line Water Leakage  Problem",
//     "CSP-2 Breakout",
//     "CSP-2 Cast Abort",
//     "CSP-2 Mature",
//     "CSP-2 Mill Problem",
//     "CSP-2 Pinch Roll Out",
//     "CSP-2 abort due to cobble in Mill",
//     "CSP-2 mature",
//     "CSP-2 stopped due to cobble in Mill",
//     "CT Car Ladle Stand Broken",
//     "CU Cylinder Guide Roller Change",
//     "Cal Wire Not Running So Caster#2 Seq Break",
//     "Capital Shutdown",
//     "Capsul Not Available For Air Pressure",
//     "Capsule Cover Not Sent By Lab Side",
//     "Capsule Not Available",
//     "Capsule Not Send By Lab",
//     "Capsule Not Send By QC",
//     "Capsule Not Sent So Sample Report Delay",
//     "Capsule_not_available",
//     "Casetr#2 Late Start",
//     "Cast Abort Due to Camber Problem",
//     "Caster #1 Mature",
//     "Caster -1 Abort M/W EBT Repaire",
//     "Caster Abort Due To Slag Found In Mould",
//     "Caster Abort Due to Camber Problem",
//     "Caster Discontinue Due to Low Temprature",
//     "Caster# 1 Abort",
//     "Caster# Mould Level Fluctuation",
//     "Caster#1 Abort",
//     "Caster#1 Abort Again Due Stopper Rising Problem",
//     "Caster#1 Abort Due To Auto Tailout",
//     "Caster#1 Abort Due To Heavy Lancing",
//     "Caster#1 Abort Due To Heavy Lancing & Stopper Not Opened",
//     "Caster#1 Abort Due To Mill Prolem",
//     "Caster#1 Abort Due To Pinch Roll Problem",
//     "Caster#1 Abort Due To Sen Erosion",
//     "Caster#1 Abort Due To Shear Problem",
//     "Caster#1 Abort Due To Stopper Rising Problem",
//     "Caster#1 Abort Due to  Communication Fail",
//     "Caster#1 Abort Due to AMLC Problem",
//     "Caster#1 Abort Due to Pressure Drop in Tunnel So Ladle Delay",
//     "Caster#1 Abort So Soaking Done",
//     "Caster#1 Again Abort Due To Stopper Rising Problem M/W Fettling Done, Roof Welding, Chute Welding & Earthing Welding Done",
//     "Caster#1 Automatic Mould Level Control Not Ready",
//     "Caster#1 B/D",
//     "Caster#1 B/D Due to SRM Current High",
//     "Caster#1 Backlog",
//     "Caster#1 BreakOut",
//     "Caster#1 Breakout",
//     "Caster#1 Breakout & Caster#2 Mature",
//     "Caster#1 Breakout Due to Electrical Problem",
//     "Caster#1 Breakout M/W Elbow Welding Done",
//     "Caster#1 Cast Abort Due To Shear Cut Problem",
//     "Caster#1 Discontinue Due to Camber",
//     "Caster#1 Discontinued Due To Heavy Lancing",
//     "Caster#1 Electrical Problem",
//     "Caster#1 Late Start",
//     "Caster#1 Late Start So Tapping Ladle Delay",
//     "Caster#1 Mature",
//     "Caster#1 Mature & Mould Change",
//     "Caster#1 Mature Due To Dummy Bar Problem",
//     "Caster#1 Mould Change",
//     "Caster#1 Mould Level Drop",
//     "Caster#1 Mould Oscilater Problem",
//     "Caster#1 Normal Sequence Break",
//     "Caster#1 Normal Sequence Break So Ladle Delay",
//     "Caster#1 Running Slow Due To Stucture Grade",
//     "Caster#1 Running With Slow Speed",
//     "Caster#1 SEN Drop So Tapping Ladle Delay",
//     "Caster#1 Segment Change So Tapping Ladle Delay",
//     "Caster#1 Sen Puncture",
//     "Caster#1 Sequence Abort Due to Communication Fault",
//     "Caster#1 Sequence Break Due To Ladle LM Not opening",
//     "Caster#1 Shear Cut Problem",
//     "Caster#1 Shear Problem",
//     "Caster#1 Sher Problem",
//     "Caster#1 Stop",
//     "Caster#1 Stop Due Tapping Ladle Delay (LMC)",
//     "Caster#1 Stop Due To Dummy Bar Problem",
//     "Caster#1 Stop Due To Heavy Lancing",
//     "Caster#1 Stop Due To Hydraulic Problem",
//     "Caster#1 Stop Due To LNC",
//     "Caster#1 Stop Due To LRF#3 Temperature Lance N/W",
//     "Caster#1 Stop Due To Mould Problem",
//     "Caster#1 Stop Due To Pinch Roller Problem",
//     "Caster#1 Stop Due To Slab Bulging",
//     "Caster#1 Stop Due to Heat Return from Caster (Low Temp.)",
//     "Caster#2 Abort",
//     "Caster#2 Abort Due To Auto Tail Out",
//     "Caster#2 Abort Due To Dummy Bar Problem",
//     "Caster#2 Abort Due To F-4 Work Roll Spall",
//     "Caster#2 Abort Due To Mould Level Down",
//     "Caster#2 Abort Due To Mould Level High",
//     "Caster#2 Abort Due to Dummy Bar Stuck",
//     "Caster#2 Abort Due to LNC Problem",
//     "Caster#2 Abort Due to Mould Boilling",
//     "Caster#2 Abort Due to Mould Overflow",
//     "Caster#2 Abort Due to Pinch Roll Problem",
//     "Caster#2 Abort Due to Slab Stuck in Shear",
//     "Caster#2 B/O Due To Drive Fault In Tunnel FC",
//     "Caster#2 Backlog",
//     "Caster#2 Breaker Problem So Casting Abort",
//     "Caster#2 Breakout",
//     "Caster#2 Breakout Due To Pinch Roll Problem",
//     "Caster#2 Breakout M/W Shell Change",
//     "Caster#2 Brealout",
//     "Caster#2 Cast Abort",
//     "Caster#2 Cast Abort Due To Crane#403 Trip",
//     "Caster#2 Discontinue Due to LRF#3 Trolly Movement Problem",
//     "Caster#2 Discontinue Due to LRF-3 Trolly Movement Problem",
//     "Caster#2 Discontinue Due to Turrent Rotation Problem",
//     "Caster#2 Late Start",
//     "Caster#2 Late Start So Back Log Create",
//     "Caster#2 Mature",
//     "Caster#2 Mature & Billet Caster Not Ready",
//     "Caster#2 Mature & Pinch Roll Problem",
//     "Caster#2 Mature Due to Structure Grade",
//     "Caster#2 Mould Change",
//     "Caster#2 Narrow Section So Tapping Ladle Delay",
//     "Caster#2 Normal Sequence Break",
//     "Caster#2 Not Started So Tapping Ladle Delay",
//     "Caster#2 Pinch Roll Change",
//     "Caster#2 SEN Broken from Bottom",
//     "Caster#2 Speed Slow",
//     "Caster#2 Starting Delay",
//     "Caster#2 Stop",
//     "Caster#2 Stop Due To Drive Fault In Tunnel FC",
//     "Caster#2 Stop Due To Mould Water Flow Stop",
//     "Caster#2 Stop Due To Mould Water Flow Stop M/W Combustion Chamber Lining Done",
//     "Caster#2 Stop Due To Tunnel F/C Drive Problem",
//     "Caster#2 Stop Due To Water Leakage Arrested in Elbow  Segment Zone",
//     "Caster#2 Stop Due to Low Temp.",
//     "Caster#2 Stop Due to Mould Leakage So FC Hold",
//     "Caster#2 Stop Due to Pinch Roller Drive  Trip",
//     "Caster#2 Turret Rotary Hydraulic Leakage",
//     "Caster#2 Turret Rotation Problem",
//     "Caster-1 Abort Due to Sen Cut",
//     "Caster-1 Abort Due to Sen Cut So Tapping Ladle Delay",
//     "Caster-1 Abort Due to Slab Stopped on High Chamber",
//     "Caster-1 Abort Due to Stopper Rise",
//     "Caster-1 Break Out",
//     "Caster-1 Breakout",
//     "Caster-1 breajiyt",
//     "Caster-2 Abort Due to Pinch Roll Problem",
//     "Caster-2 Abort Due toTurret Problem",
//     "Caster-2 B/O  Due To Low Temp.",
//     "Caster-2 Breakout M/W Delta Change and E#2 Cooling Ring Change",
//     "Caster-2 Cast Abort",
//     "Caster-2 Mature",
//     "Caster1-Abort",
//     "Caster1-Abort So Tapping Ladle Delay",
//     "Caster1-Breakout",
//     "Caster1-Breakout M/W Phase-1 Cooling Ring Ms Pipe Welding Done",
//     "Caster1-Breakout So Delta Changed",
//     "Caster1-Normal Sequence Break",
//     "Caster1-Normal_Sequence_break",
//     "Caster2#Breakout So CSP Backlog",
//     "Caster2-Abort",
//     "Caster2-Abort So Ladle delay",
//     "Caster2-Abort So Tapping Ladle Delay",
//     "Caster2-Breakout",
//     "Caster2-Breakout Due to Abnormal Bubling",
//     "Caster2-Breakout Due to Pinch Roll Trip",
//     "Caster2-Breakout M/W EBT repaire and Fettling Done",
//     "Caster2-Breakout So Tapping Ladle delay",
//     "Caster2-Mould_change",
//     "Caster2-Normal_Sequence_break",
//     "Celox  Not Showing",
//     "Celox Consent Not Obtain",
//     "Celox Lance N/W",
//     "Celox Lance Not Ready",
//     "Celox Lance Not Working",
//     "Celox Lance Problem",
//     "Celox Misfire",
//     "Celox Not Reading",
//     "Celox Not Ready",
//     "Celox Not Show",
//     "Celox Not Showing",
//     "Celox Not Working",
//     "Celox Problem",
//     "Celox Reading Not Obtained",
//     "Celox Reading Not Showing",
//     "Celox Reading Problem",
//     "Celox Temp lance Machine N/W",
//     "Chamber Elobow Leakage Welding Done",
//     "Charge Basket Hook Fail",
//     "Charge Not Open So Charging Delay",
//     "Charging Basket Ceiling Damaged",
//     "Charging Delay",
//     "Charging Delay Due to Uneven Charge",
//     "Checking & Patching",
//     "Chute Hole Jam",
//     "Chute Hopper Jam",
//     "Chute In Limit Problem",
//     "Chute In Out Problem",
//     "Chute Jam",
//     "Chute Jam Due To Over Size Dolo",
//     "Chute Jam Due To Over Size Flux",
//     "Chute Jam Due To Over Size Lime",
//     "Chute Jam Due To Over Size Of Lime",
//     "Chute Jam Due To Over Size Of Material Found",
//     "Chute Jam Due to Over Size",
//     "Chute Jam Due to Over Size Bricks Found",
//     "Chute Jam Due to Over Size Flux",
//     "Chute Jam Due to Plate Stuck on the Feeding Chute",
//     "Chute Jam Due to Refractory Bricks",
//     "Chute Jam Due to Stuck in Chute So Process Delay",
//     "Chute Jam So Cleaning Done",
//     "Chute Jam So FC Hold",
//     "Chute Movement Problem",
//     "Chute Not Out in Auto Mode",
//     "Chute Problem So Furnace Hold",
//     "Chute Tunnel Leakage So Welding Done",
//     "Chute_Jam",
//     "Clamp Access Gate Alarm",
//     "Cobble In Mill",
//     "Cobble In Mill So Tapping Ladle Delay",
//     "Cobble in Mill",
//     "Cobble in Mill So Speed Slow",
//     "Coject  Leakage",
//     "Coject Not Healthy",
//     "Coject Panel Water Leakage",
//     "Coject Panel-2 Leakage",
//     "Coject Panel-2 Leakage So Welding",
//     "Coject Work Done",
//     "Coject#3 Main Oxygen Line Repair",
//     "Coject-2 Back Pressure High",
//     "Coject-3 Burner Changing Work",
//     "Coject-3 Main Hose Brust So Refractory Mass Packed",
//     "Coject-3 Not Working",
//     "Cojet Not Working",
//     "Cojet O2 Hose Change",
//     "Cojet Panel Water Leakage",
//     "Cojet Panel Water Leakage So Welding Done",
//     "Cojet Panel Water Leakage Welding Done",
//     "Cojet Panel-2 Change",
//     "Cojet Pannel#2 Leakage Welding & Cojet-3 Burner Change",
//     "Cojet Shrouding Not Fix In Cojet#3",
//     "Cojet Trip Due To Mix Alarm",
//     "Cojet#03 O2 Hose Change",
//     "Cojet#03 O2 Hose Damaged",
//     "Cojet#1 Burner Change",
//     "Cojet#1 Hose Change",
//     "Cojet#1 Hose change",
//     "Cojet#1 Main Hose Change",
//     "Cojet#1 Main Hose Leakage",
//     "Cojet#1 Main Oxygen Hose Change",
//     "Cojet#2 & 3 Change",
//     "Cojet#2 Area Red Hot Observation So FC Hold",
//     "Cojet#2 Back Pressure",
//     "Cojet#2 Burner Jam",
//     "Cojet#2 Flange Leakage",
//     "Cojet#2 Flange Tighting",
//     "Cojet#2 Hose Change",
//     "Cojet#2 Jam",
//     "Cojet#2 Not Working",
//     "Cojet#2 Panel Leakage Welding Done",
//     "Cojet#2 Panel Welding",
//     "Cojet#2 Pannel Leakage So Pannel Replaced",
//     "Cojet#2 Pannel Water Leakage Welding Done",
//     "Cojet#3 Back Fire",
//     "Cojet#3 Burner Change",
//     "Cojet#3 Burner Problem",
//     "Cojet#3 Hose Change",
//     "Cojet#3 Hose Lekage",
//     "Cojet#3 Lance Change",
//     "Cojet#3 Main Hose Change and Roof Back Limit Problem",
//     "Cojet#3 Main O2 Hose Changed",
//     "Cojet#3 Main Oxygen Hose & Shourding Hose Changed",
//     "Cojet#3 Main Oxygen Hose Change",
//     "Cojet#3 Pannel Welding",
//     "Cojet#3 Shourd O2 Hose Change",
//     "Cojet-2 Surrounding Hose Change",
//     "Coke Hose Leakage",
//     "Coke Injection Burner Change",
//     "Coke Injection Not Working",
//     "Coke Injection Problem",
//     "Coke Injection Repairing",
//     "Coke Injection System Not Working",
//     "Coke Injector Jam",
//     "Coke Jam",
//     "Coke Jam Cleaning",
//     "Coke Not Running",
//     "Coke Pipe Change",
//     "Coke Refilling Problem",
//     "Coke Repaire",
//     "Coke#1 Nozzle Change",
//     "Coke#6 Injector Change",
//     "Coke-5 Jam and Coke-6 Leak",
//     "Cold F/C So Delay",
//     "Cold FC So Fettling",
//     "Cold FC So Process Delay",
//     "Cold FC Start after Shell Change So More Processing Time",
//     "Cold Furnace So Process Delay",
//     "Combustion Chamber Repaired",
//     "Communication Fail",
//     "Communication Failed",
//     "Communication Failure",
//     "Communication Fall in Caster",
//     "Communication Problem",
//     "Communication Problem So Electrode Change Delay",
//     "Communication Problem So material Feeding Stop",
//     "Communication fail so Hydraulic Trip",
//     "Compressure Air Pressure Drop",
//     "Control Panel Power OFF",
//     "Conver System Not Working",
//     "Conveyor Belt Not Working So FC Hold",
//     "Conveyor Belt Trip",
//     "Conveyor KM30 & 40 Trip",
//     "Conveyor System Not Working Properly",
//     "Cooling Alaram",
//     "Cooling Alarm",
//     "Cooling Continue Running So Electrode Jam & Cleaning Done",
//     "Cooling Hose Change",
//     "Cooling Ring Cleaning",
//     "Cooling Ring Continue Running",
//     "Cooling Ring Fixing & Declamping Hose Change",
//     "Cooling Ring Hose Change",
//     "Cooling Ring Not Working",
//     "Cooling Ring Welding",
//     "Cooling Ring-3 Disconnected From Holder",
//     "Cooling Water Flow Problem",
//     "Cooling Water Inlet Temp. High Due to CT Fan Not Working",
//     "Cooling ring broken",
//     "Copper Pad Cooling Hose Leakage So Change",
//     "Copper Pad Leakage,Water Seeping From Bay Panel",
//     "Copper Pad Spark",
//     "Crane #103 B/D",
//     "Crane #103 Under Maintenance",
//     "Crane #201 B/D",
//     "Crane #201 Hanger Slow",
//     "Crane #202 Hanger Slow",
//     "Crane #203 B/D",
//     "Crane #204 B/D",
//     "Crane #204 Engage In shell Shifting",
//     "Crane #402 B/D",
//     "Crane #403 B/D",
//     "Crane Busy",
//     "Crane Busy In Shell Shifting By Mechanical",
//     "Crane Busy So Ladle Delay",
//     "Crane Busy in EAF-1 Shell Change",
//     "Crane Busy to Lift Casting Ladle",
//     "Crane Enegaed In FC-2 Shell Change",
//     "Crane Engage",
//     "Crane Engage #EAF-3",
//     "Crane Engage For Shell Change In FC#2",
//     "Crane Engage In EAF-1",
//     "Crane Engage In EAF-1 Shell Change",
//     "Crane Engage In FC-1",
//     "Crane Engage In FC-3 Shell Change",
//     "Crane Engage In FC-4 For Fettling",
//     "Crane Engage In HMDS So Power On Delay",
//     "Crane Engage In LRF#2 So Ladle Delay",
//     "Crane Engage So Fc Hold",
//     "Crane Engage at EAF#2",
//     "Crane Engage at FC#2",
//     "Crane Engage at FC-4 for Electrode Change",
//     "Crane Engage in EAF-2",
//     "Crane Engage in EAF-3 Due to Tilter Not Lifting",
//     "Crane Engage in FC-2 for Shell Change",
//     "Crane Engage in Heat Shifting So Ladle Delay",
//     "Crane Engaged",
//     "Crane Engaged At EAF#3",
//     "Crane Engaged At FC#04",
//     "Crane Engaged At FC#2",
//     "Crane Engaged At LRF#2",
//     "Crane Engaged EAF-1 So Single Crane Electrode Change",
//     "Crane Engaged For FC-1 B/D Attend",
//     "Crane Engaged For Shell Shifting",
//     "Crane Engaged In EAF#2",
//     "Crane Engaged In FC#3",
//     "Crane Engaged In FC-2",
//     "Crane Engaged In FC-3 Charging",
//     "Crane Engaged In FC-3 For Shell Change",
//     "Crane Engaged In FC-4",
//     "Crane Engaged In Heat Shifting",
//     "Crane Engaged In LRF",
//     "Crane Engaged Ladle Delay",
//     "Crane Engaged So Ladle Delay",
//     "Crane Engaged Under CMD",
//     "Crane Engaged With EAF#3 Shell Change",
//     "Crane Engaged at EAF#2",
//     "Crane Engaged at EAF#4 for Electrode Change",
//     "Crane Engaged at FC#1",
//     "Crane Engaged at FC#1 for Shell Change So Power On Delay",
//     "Crane Engaged at FC#2",
//     "Crane Engaged at FC#4",
//     "Crane Engaged for Shell Change",
//     "Crane Engaged in Combusition Box So Power On Delay",
//     "Crane Engaged in EAF#2",
//     "Crane Engaged in EAF#2 for Electrode Change",
//     "Crane Engaged in EAF#3 for HM Pouring",
//     "Crane Engaged in EAF-3 Charging",
//     "Crane Engaged in EAF-3 Elbow Adjustment",
//     "Crane Engaged in Eaf-2 So HM Delay",
//     "Crane Engaged in FC#2",
//     "Crane Engaged in FC#4",
//     "Crane Engaged in LRF So Tapping ladle delay",
//     "Crane Engaged in VD",
//     "Crane Engange in FC-3 For Lifting Tilter",
//     "Crane Engeged FC#4",
//     "Crane No# 202 Hanger Trip",
//     "Crane No#102 Trip So HM Delay",
//     "Crane No#102 Under Maintnance",
//     "Crane No#103 B/D",
//     "Crane No#103 B/D  So Waiting for HM",
//     "Crane No#201 Hanger Slow",
//     "Crane No#201 Single Motor Running",
//     "Crane No#201 Under Maintenance",
//     "Crane No#201 Under Preventive Maintnance",
//     "Crane No#202 B/D",
//     "Crane No#202 Under Maintnancce",
//     "Crane No#202 Under Maintnance",
//     "Crane No#203 Hook Not Working Properly",
//     "Crane No#203 Main Hanger Slow",
//     "Crane No#203 Small CT Stop",
//     "Crane No#203 Under CMD",
//     "Crane No#203 Under Maintnance",
//     "Crane No#203 Under Preventive Maintnance",
//     "Crane No#204  B/D",
//     "Crane No#204 B/D",
//     "Crane No#204 LT Trip",
//     "Crane No#204 LT trip",
//     "Crane No#204 Slow Movement",
//     "Crane No#204 Under CMD",
//     "Crane No#204 Under Maintnance",
//     "Crane No#401 B/D",
//     "Crane No#401 Hook 60 T Not Working  So Ladle Delay",
//     "Crane No#402 B/D",
//     "Crane No#402 Brake Shoe Problem So Tapping Ladle delay",
//     "Crane No#402 Main Hoist Wire Rope Slipped",
//     "Crane No#403 B/D",
//     "Crane No#403 Slow So Ladle delay",
//     "Crane No-101 Magnet B/D So Scrap Charge Delay",
//     "Crane No-102 Hanger Problem",
//     "Crane No-102 Unable to Pouring More Than 60 T Metal",
//     "Crane No-201 B/D",
//     "Crane No-201 Hanger Slow",
//     "Crane No-201 Single Motor Running",
//     "Crane No-202 B/D",
//     "Crane No-202 CT Stop",
//     "Crane No-203 LT Trip",
//     "Crane No-203 Trip Before HM Pouring",
//     "Crane No-203 Under CMD",
//     "Crane No-204 Tripped",
//     "Crane No-402 B/D",
//     "Crane No-402 Under Maintnance",
//     "Crane No.201 hanger slow",
//     "Crane No.203 slow working",
//     "Crane No.204 LT trip",
//     "Crane No.204 LT tripped",
//     "Crane No401 Engage in New Ladle Shifting So Tapping Ladle Ddelay",
//     "Crane Operator Not Following Instruction So Ladle Delay",
//     "Crane Struck With Ladle No-7 So CSP Stop",
//     "Crane# 201 LT Trip",
//     "Crane# 203 B/D",
//     "Crane# 404 B/D",
//     "Crane#101 B/D",
//     "Crane#101 Operator Not Available",
//     "Crane#101 Under Maintenance",
//     "Crane#102",
//     "Crane#102 2B/D",
//     "Crane#102 B/D",
//     "Crane#102 Hanger Lifting Problem",
//     "Crane#102 Hanger Problem",
//     "Crane#102 Hanger Slow",
//     "Crane#102 LT Trip",
//     "Crane#102 Single Motor Working",
//     "Crane#102 Trip",
//     "Crane#102 Unable To Lift More Than 55T HM",
//     "Crane#102 Unable to Hang 55 Plus Metal So Top Pouring Delay",
//     "Crane#102 Under Maintenance",
//     "Crane#102 Under Maintnance",
//     "Crane#102B/D",
//     "Crane#103 B/D",
//     "Crane#103 CT Trip",
//     "Crane#103 Crane B/D",
//     "Crane#103 Engaged",
//     "Crane#103 Hanger Slow",
//     "Crane#103 Hanger Trip",
//     "Crane#103 Trip",
//     "Crane#103 Under CMD",
//     "Crane#201  B/D",
//     "Crane#201 & 202 Busy In Shell Changed",
//     "Crane#201 & 202 Under Maintenance",
//     "Crane#201 B/D",
//     "Crane#201 CT Trip",
//     "Crane#201 Gear Box Damaged",
//     "Crane#201 Hange Slow",
//     "Crane#201 Hanger  Slow",
//     "Crane#201 Hanger Slow",
//     "Crane#201 Hanger Trip",
//     "Crane#201 Hook Not Working",
//     "Crane#201 Hook Trip",
//     "Crane#201 LT Slow",
//     "Crane#201 LT Trip",
//     "Crane#201 Main Hanger Not Working",
//     "Crane#201 Main Hanger Slow",
//     "Crane#201 Main Hoist Level Failure",
//     "Crane#201 Main Hoist Slow",
//     "Crane#201 Main Hoist Trip",
//     "Crane#201 Not Working",
//     "Crane#201 Single Motor",
//     "Crane#201 Single Motor Running",
//     "Crane#201 Slow Working",
//     "Crane#201 Trip",
//     "Crane#201 Under CMD",
//     "Crane#201 Under CMD Team",
//     "Crane#201 Under Maintance",
//     "Crane#201 Under Maintenance",
//     "Crane#201 Under Maintnance",
//     "Crane#201 and Crane No#202 Under Maintenance",
//     "Crane#201B/D",
//     "Crane#202  B/D",
//     "Crane#202 60T Hook Not Working",
//     "Crane#202 B/D",
//     "Crane#202 B/D 60T Hook Trip",
//     "Crane#202 B/D During  Shell Change",
//     "Crane#202 B/O",
//     "Crane#202 CT Slow",
//     "Crane#202 CT Trip",
//     "Crane#202 Engage In FC-2 Shell Change Work So Electrode Changed Delay",
//     "Crane#202 Engaged In Shell Change",
//     "Crane#202 Engaged at EAF-1 For Shell Change",
//     "Crane#202 Hanger  Slow",
//     "Crane#202 Hanger Slow",
//     "Crane#202 Hanger Stop",
//     "Crane#202 Hanger Trip",
//     "Crane#202 Hook Not Working",
//     "Crane#202 Hook Trip",
//     "Crane#202 LT Slow Working",
//     "Crane#202 LT Trip",
//     "Crane#202 Main Hanger Slow",
//     "Crane#202 Main Hanger Trip",
//     "Crane#202 Main Hoise Trip",
//     "Crane#202 Main Hoist Not Working",
//     "Crane#202 Main Hoist Slow",
//     "Crane#202 Main Hoist Slow Working",
//     "Crane#202 Main Hoist Trip",
//     "Crane#202 Main Host Slow",
//     "Crane#202 Not Working",
//     "Crane#202 Operator Not Working Properly Ladle Lifting",
//     "Crane#202 Pully Change",
//     "Crane#202 Running with Single Motor",
//     "Crane#202 Slow Working",
//     "Crane#202 Small CT Trip",
//     "Crane#202 Stop",
//     "Crane#202 Trip",
//     "Crane#202 Under Maintainance",
//     "Crane#202 Under Maintaince",
//     "Crane#202 Under Maintenance",
//     "Crane#202 Under Maintnance",
//     "Crane#202B/D",
//     "Crane#202MT Trip",
//     "Crane#203 (30MT) Problem",
//     "Crane#203 B/D",
//     "Crane#203 CT Not Working",
//     "Crane#203 Engage",
//     "Crane#203 Engaged In EAF#2",
//     "Crane#203 Engaged In FC-4 For Electrode Change",
//     "Crane#203 Hanger Slow",
//     "Crane#203 Hanger Trip",
//     "Crane#203 Hook Not Working So Power On Delay",
//     "Crane#203 LT & CT Break Not Working",
//     "Crane#203 LT & Hanger Slow",
//     "Crane#203 LT Shaft Broken",
//     "Crane#203 LT Slow",
//     "Crane#203 LT Trip",
//     "Crane#203 LT Tripping",
//     "Crane#203 Main Hanger Slow",
//     "Crane#203 Pully Changed",
//     "Crane#203 Single Motor Running",
//     "Crane#203 Slow Working",
//     "Crane#203 Trip",
//     "Crane#203 Under CMD",
//     "Crane#203 Under Maintenance",
//     "Crane#204  B/D",
//     "Crane#204 30T Hook Broken",
//     "Crane#204 B/D",
//     "Crane#204 B/O",
//     "Crane#204 CT Closed",
//     "Crane#204 CT Not Working",
//     "Crane#204 CT Trip",
//     "Crane#204 Hanger Slow",
//     "Crane#204 Hanger Trip",
//     "Crane#204 Hook B/D",
//     "Crane#204 LT B/D",
//     "Crane#204 LT Drive Change",
//     "Crane#204 LT Not Working",
//     "Crane#204 LT Slow",
//     "Crane#204 LT Trip",
//     "Crane#204 Main Hanger Trip",
//     "Crane#204 Main Hoist Slow",
//     "Crane#204 Main Hoist Trip",
//     "Crane#204 Main Host Trip",
//     "Crane#204 Pully B/D",
//     "Crane#204 Single Motor Running",
//     "Crane#204 Trip",
//     "Crane#204 Trip During New Shell Shifting",
//     "Crane#204 Under AC Maintnance",
//     "Crane#204 Under CMD",
//     "Crane#204 Under Maintenance",
//     "Crane#401 B/D",
//     "Crane#401 Engaged In Material Shifting",
//     "Crane#401 Hanger Slow",
//     "Crane#401 Hanger Stuck With Ladle No-7 So CSP-1 Stop",
//     "Crane#401 Single Motor Running",
//     "Crane#401 Trip",
//     "Crane#401 Under CMD",
//     "Crane#402  B/D",
//     "Crane#402 60MT Hook Not Working",
//     "Crane#402 B/D",
//     "Crane#402 B/D & Pully Changed So Ladle delay",
//     "Crane#402 B/D So Slag Door Welding Done",
//     "Crane#402 Crane Operator  Bhishma Yadav Slipt in Crane So ladle Delay",
//     "Crane#402 Hanger Problem",
//     "Crane#402 Main Hanger Not Working",
//     "Crane#402 Not Working",
//     "Crane#402 Single Motor Running",
//     "Crane#402 Trip",
//     "Crane#402 Under CMD",
//     "Crane#402 Wheel Change",
//     "Crane#403  B/D",
//     "Crane#403 B/D",
//     "Crane#403 B/D Due to  LT Wheel Damage",
//     "Crane#403 B/D M/W Roof Welding Done",
//     "Crane#403 B/D So Tapping Ladle Delay",
//     "Crane#404 B/D",
//     "Crane#404 Crane Operator  Not Responding So ladle Delay",
//     "Crane#404 Got Auxilary Hoist Tripped",
//     "Crane#404 Hanger Stop",
//     "Crane#404 Small CT Trip",
//     "Crane-202 under maintenance",
//     "Crane-203 engaged in EAF-3",
//     "Crane_103 B/D",
//     "Crane_202 B/D",
//     "Crane_202 Stop",
//     "Crane_203 B/D",
//     "Crane_204 Slow Movement",
//     "Cranr#203 B/D",
//     "Csp Cast Abort Due To Shear Cut Problem",
//     "Cylinder Piston Rod Broken",
//     "DOCB I Pin Out So Ladle Delay",
//     "DRI Belt Trip",
//     "DRI Drop Test Delay",
//     "DRI Drop Test Taken",
//     "DRI Feeding Belt Stop",
//     "DRI Feeding Belt Trip",
//     "DRI Feeding Chute Jam",
//     "DRI Feeding Chute Out Constent Limit Missing",
//     "DRI Hopper Jam",
//     "DRI Not Running So FC Hold",
//     "DRI Quality Poor",
//     "DRI Runout",
//     "DRI-quality_poor",
//     "DSL Off So Wait For HM",
//     "DSL Trip",
//     "De-phos prlblem due to poor quality of lime",
//     "De-phos problem",
//     "Decarburisation Delay",
//     "Decarburisation Problem",
//     "Decarburization",
//     "Decarburization Delay",
//     "Decarburization Delay Due to Cojet#1 Jam",
//     "Decarburization Problem",
//     "Decarburization Problem Due to High Silicon",
//     "Declamping Hose Leakage",
//     "Delay Due to Less Power",
//     "Delay in Getting HM",
//     "Delta Change",
//     "Delta Change & Delta Hose  Changed",
//     "Delta Change and Roof Change",
//     "Delta Changed",
//     "Delta Chipping Due to Centering Problem",
//     "Delta Cleaning",
//     "Delta Cool Hose Leakage",
//     "Delta Cooling Hose Change",
//     "Delta Cooling Hose Heavy Leakage",
//     "Delta Cooling Hose Leakage So Change",
//     "Delta Cooling Hose Leakage So Changed",
//     "Delta Gap In Electrode 1",
//     "Delta Hose Leakage",
//     "Delta Jam Cleaning",
//     "Delta Leakage",
//     "Delta Leakage So Welding",
//     "Delta Leakage Welding",
//     "Delta Ring Jam So Cleaning",
//     "Delta and Shell changed",
//     "Delta changed",
//     "Dephos Delay",
//     "Dephos Delay Due to Poor Quality of Lime",
//     "Dephos Problem",
//     "Dephos Problem Due to High Silicon",
//     "Dephos Problem Due to Poor Quality Of Lime",
//     "Dephos Problem Due to Poor Quality of Lime",
//     "Dephos. Delay",
//     "Dephos. Delay Due to Poor Quality of Lime",
//     "Dephos. Problem",
//     "Dephos. Problem Due to Poor Quality pg Lime",
//     "Dephose Delay",
//     "Dephose Delay Due to Poor Quality of Lime",
//     "Dephose Problem",
//     "Dephose Problem Due to Poor Quality of Lime",
//     "Dephosphorisation Delay",
//     "Dephosphorisation Problem",
//     "Dephosporization Delay",
//     "Dephosporization Problem",
//     "Dephosrisation Problem",
//     "Dolo Over Feeding",
//     "Dolo Run Out",
//     "Dolo Runout",
//     "Dolo Shortage",
//     "Dolomite Shortage",
//     "Door C Panel Welding",
//     "Door Launder Not Ready  So Top Pouring",
//     "Double Ladle Taken",
//     "Dri Feeding problem In Auto Mode",
//     "Drive Fault in Coiler",
//     "Duck Panel Falldown So Fixing",
//     "Due To 9 Heat In LRF So CSP Backlog",
//     "Dummy Bar Problem",
//     "During De-Slagging F/C Auto Tilted",
//     "During Tapping Back Tilting Problem",
//     "Dust and Slag Fall in Swing Area So Track Jam",
//     "E#3 CU Pad Leakage",
//     "E-1 Change Due to Less Gap",
//     "E-1 Cooling Ring Adjusted",
//     "E-1 Copper Pad Red Hot",
//     "E-1 Limit Not Working",
//     "E-2 Arm Regulation Faile",
//     "E-2 Change By Single Crane As Crane#203 Under Maintenance",
//     "E-2 Declamping Hose Change",
//     "E-3 Clamping Hydraulic Hose Change",
//     "E-3 Cooling Ring Welding",
//     "E-3 Sticker Jam So Spark and E#3 E#2 Change",
//     "E1 Arm Regulation Problem",
//     "E1 Change",
//     "E1 Cooling Ring Lock",
//     "E1 changed",
//     "E2 Declaming Hose Changed",
//     "E2 Getting Slip",
//     "E2 Regulation Hose Leakage So Welding Done",
//     "E2 Regulation Problem",
//     "E2 Slip",
//     "E2 addition",
//     "E2 addition and E3 adajusted",
//     "E3 Arm Automatically Down",
//     "E3 Arm Cooling Alarm",
//     "E3 Cooling Hose Change",
//     "E3 Cooling Ring Fixing",
//     "E3 Cooling Ring Water Accumaleted In Bay  Panel",
//     "E3 Declamping MS Pipe Welding",
//     "E3 Holder Spark",
//     "E3 Pouring Command Problem",
//     "E3 Slip",
//     "E3 Slipped",
//     "EAF 3&4 DSL Trip",
//     "EAF DSL Trip",
//     "EAF LTC Cable Damage",
//     "EAF Logistic",
//     "EAF Sample Report Delay",
//     "EAF Tilting Problem",
//     "EAF#1 LTC Car B/D",
//     "EAF#2 Shell Change So Power On Delay",
//     "EAF#3 Communication Problem",
//     "EAF#3 Plan For Shell Change So Crane-4 Engage With Sheel Lifting",
//     "EAF#3 Under Shell Change So Top Pouring",
//     "EAF#4 Conveyor Not Ready So Delay For Sample Report",
//     "EAF#4 System Error",
//     "EAF-1 PLC Trip",
//     "EAF-2 Back Limit Not Coming",
//     "EAF-3 Delta Change",
//     "EAF-3 Shell Changed So Delay",
//     "EAF-3 breakdown so heat transferred from LRF-3",
//     "EAF-Sample report delay",
//     "EAF-VCB",
//     "EBT  Repair",
//     "EBT  Repaire",
//     "EBT & End Bricks Eroded So Gap Adjustment Done",
//     "EBT Bay Panel Jam",
//     "EBT Bay Pannel Jam Removing Done",
//     "EBT Bench Pressure Low",
//     "EBT Box Jam Cleaning",
//     "EBT Cleaing",
//     "EBT Cleaniang",
//     "EBT Cleaning",
//     "EBT Cleaning & Lance Not Ready",
//     "EBT Cleaning and  Repaire",
//     "EBT Close Problem",
//     "EBT Cover Adjust",
//     "EBT Cover Change",
//     "EBT Cover Cleaning",
//     "EBT Cover Cleaning Electrode Adjusted",
//     "EBT Cover Hose Change",
//     "EBT Cover Jam",
//     "EBT Cover Jam Cleaning",
//     "EBT Cover Jam Remove by Crane",
//     "EBT Cover Repaired",
//     "EBT Crown Cleaning",
//     "EBT Cylinder Changed",
//     "EBT End Brick Crown Sticking Cleaning",
//     "EBT End Brick Jam Lancing Pipe Not Ready So EBT Filling Delay",
//     "EBT End Brick Observation",
//     "EBT End Bricks Eroded So Lancing Done",
//     "EBT End Bricks Jam Cutting Pipe Not Ready",
//     "EBT End Bricks Patching",
//     "EBT End Bricks Repaire",
//     "EBT Filling Delay Due To Refractory",
//     "EBT Filling Delay Due to EBT Cover Jam Cleaning",
//     "EBT Flapper Aadjustment & Stopper Welding",
//     "EBT Flapper Adjusted",
//     "EBT Flapper Adjusted & Stopper Welding",
//     "EBT Flapper Adjustment",
//     "EBT Flapper Checking",
//     "EBT Flapper Closing Problem",
//     "EBT Flapper Compressure Drop",
//     "EBT Flapper Cylinder Not Operated Fully",
//     "EBT Flapper Open Close Problem",
//     "EBT Flapper Open Limit Problem",
//     "EBT Flapper Open Problem",
//     "EBT Flapper Opening and Closing Problem",
//     "EBT Flapper Stopper Welding",
//     "EBT Flapper Unlock Problem",
//     "EBT Free Opening Problem",
//     "EBT Hole Cleaning",
//     "EBT Hole Cleaning & Electrode Change",
//     "EBT Hole Jam  Cleaning",
//     "EBT Hole Jam With Refractory Mass",
//     "EBT Hose Cleaning",
//     "EBT Housing Jam",
//     "EBT Housing Jam Cleaning",
//     "EBT Jam",
//     "EBT Jam  Cleaning",
//     "EBT Jam ,Gunning & Top Pouring",
//     "EBT Jam Bricks In Tube",
//     "EBT Jam By Refractory Mass",
//     "EBT Jam By Refractory Material",
//     "EBT Jam Clean",
//     "EBT Jam Cleaning",
//     "EBT Jam Cleaning & Repaired",
//     "EBT Jam Cleaning Done",
//     "EBT Jam Cleaning Due to Refractory Mass Remove from Nose Area",
//     "EBT Jam Cleaning and Fettling Done",
//     "EBT Jam Clear",
//     "EBT Jam Due Ramming Mass Stuck In EBT",
//     "EBT Jam Due To Fettling Mass",
//     "EBT Jam Due To Ramming Mass Displaced",
//     "EBT Jam Due To Ramming Mass Got Stuck",
//     "EBT Jam Due To Ramming Mass Struck",
//     "EBT Jam Due To Ramming Mass Stuck In EBT",
//     "EBT Jam Due To Refractory Mass",
//     "EBT Jam Due To Refractory Mass Stuck",
//     "EBT Jam Due To Refractory Mass Stuck In EBT",
//     "EBT Jam Due With Fettling Mass",
//     "EBT Jam Due to Fettling Mass",
//     "EBT Jam Due to Fettling Mass Stuck in EBT",
//     "EBT Jam Due to Ramming Mass",
//     "EBT Jam Due to Ramming Mass & Brick Coming in EBT",
//     "EBT Jam Due to Ramming Mass Struct in EBT",
//     "EBT Jam Due to Ramming Mass Stuck",
//     "EBT Jam Due to Refractory Mass",
//     "EBT Jam Due to Refractory Mass Struct in EBT Hole",
//     "EBT Jam Due to Refractory Mass Stuck",
//     "EBT Jam Lancing",
//     "EBT Jam Occurred Due to Displacement of Ramming Mass",
//     "EBT Jam Refractory Mass",
//     "EBT Jam So Cleaning",
//     "EBT Jam So Cleaning Done",
//     "EBT Jam With Fettling Mass",
//     "EBT Jam With Mass",
//     "EBT Jam With Refractory Mass",
//     "EBT Jam With Refractory Material",
//     "EBT Jam and EBT Repaire",
//     "EBT Jammed",
//     "EBT L Pipe Not Ready",
//     "EBT L Pipe Size Big So Tapping Delay Faced",
//     "EBT Lancing Jam",
//     "EBT Lancing Pipe Not Ready",
//     "EBT Lancing Pipe Not Ready So Tapping Delay",
//     "EBT Lock Consent",
//     "EBT Lock Consent Missing",
//     "EBT Lock Constent Not Show",
//     "EBT Lock Error",
//     "EBT Lock Problem",
//     "EBT Lock Unlock Issue",
//     "EBT Mass Stuck On Housing",
//     "EBT Mass Stuck in EBT Hole",
//     "EBT Not  Free Open Lancing Done",
//     "EBT Not Free Not Open",
//     "EBT Not Free Open",
//     "EBT Not Free Opening",
//     "EBT Not Free Openinig",
//     "EBT Not Getting Unlocked Clyinder Problem",
//     "EBT Not Open Freely",
//     "EBT Open Consent Problem",
//     "EBT Puncture",
//     "EBT Quality Poor So EBT Not Free Opening",
//     "EBT Repair",
//     "EBT Repaire",
//     "EBT Repaire & Fettling Done",
//     "EBT Repaire & Gunning",
//     "EBT Repaire & Top Hole Cleaning",
//     "EBT Repaired",
//     "EBT Repaired & Fettling",
//     "EBT Repaired & Fettling Done",
//     "EBT Repaired and MS Pipe Log Cutting So Delay in Lifting EBT",
//     "EBT Repairing Done",
//     "EBT Repairing Material Put on End Bricks Area",
//     "EBT Skull Laning Pipe Not Ready So EBT Closing Delay",
//     "EBT Slop Down & EBT Close Problem",
//     "EBT Slop Repair",
//     "EBT Slope Down So EBT Filling Delay",
//     "EBT Slope Down So Slag Coming Hence EBT Filling Late",
//     "EBT Slope Near EBT Hole So EBT Filling Delay",
//     "EBT Slope Repair",
//     "EBT Tap Hole Cleaning",
//     "EBT To Hole Cleaning",
//     "EBT Top Cleaning",
//     "EBT Top Cover Cleaning",
//     "EBT Top Cover Jam",
//     "EBT Top Funnel Occurred So Filling Time Increase & Top Cover Jam",
//     "EBT Top Hole Cleaning",
//     "EBT Top Hole Jam  Cleaning",
//     "EBT Top Hole Jam Cleaning",
//     "EBT Top Hole Jam Due to Cooling Ring Water Accumulate",
//     "EBT Top Hose Cleaning",
//     "EBT Top Jam Cleaning Done",
//     "EBT Top hole Cleaning",
//     "EBT Unlock Problem",
//     "EBT Valve Change",
//     "EBT Walk Not Working from SOS Flapper",
//     "EBT Walkway Not Moving",
//     "EBT Walkway Trolly Movement Problem",
//     "EBT flaper position adjustment",
//     "EBT jam Due to Unmelt Skull",
//     "EBT jam lancing",
//     "EBT repaire",
//     "EBTCover Cleaning Done",
//     "EBTJam as EBT Mass Does Not Form Properly",
//     "EBTRepaired",
//     "EBTTop Hole Cleaning",
//     "EBT_FlapperClosing",
//     "EBT_HousingJam",
//     "EBT_Jam Lancing",
//     "EBT_NotFreeOpening",
//     "EBT_Repair",
//     "EBT_TopHoleCleaning",
//     "EBT_flapper_adjustment",
//     "ELectrode Adjusted",
//     "Effective  Delay Due to More Charge Taken",
//     "Effective Delay Due To Cold F/C After Header Welding",
//     "Effective Delay Due To FC Empty For Fettling",
//     "Effective Delay Due to Fettling",
//     "Effective Delay Faced for EBT Lancing",
//     "Effiective Delay Due To Fettling",
//     "Elbow Leakage",
//     "Elbow Leakage Observed",
//     "Elbow Leakage So Jam Cleaning Done",
//     "Elbow Leakage So Roof in Out Problem",
//     "Elbow Leakage So Shell Top Jam Cleaning",
//     "Elbow Leakage So Top Shell Jam",
//     "Elbow Leakage So Welding",
//     "Elbow Leakage Welding",
//     "Elbow Leakage Welding & KT Coke Repaired",
//     "Elbow Leakage, Roof Jam & Roof In Out Problem",
//     "Elbow Lekage",
//     "Elbow Ring Welding",
//     "Elbow Side Shell Top Jam Clening",
//     "Elbow Tie Pin Adjust",
//     "Elbow Water Cooling Hose Changed",
//     "Elbow Welding",
//     "Elbow Welding Done",
//     "Elecrode Adjustment",
//     "Electrdoe Adjusted",
//     "Electrdoe Change",
//     "Electrdoe Change Delay",
//     "Electrical Protection Alarm",
//     "Electroade Adjusted",
//     "Electroade Adjustment",
//     "Electroade Change",
//     "Electroade Changed",
//     "Electrode  Adjustment",
//     "Electrode  Change",
//     "Electrode #3 Spark",
//     "Electrode Adjestment",
//     "Electrode Adjsutment",
//     "Electrode Adjused",
//     "Electrode Adjust",
//     "Electrode Adjusted",
//     "Electrode Adjustment",
//     "Electrode Adjustment Delay",
//     "Electrode Adjustment Delay & E1 Cooling Ring Fall Down",
//     "Electrode Adjustment Delay Due To Ladder N/A",
//     "Electrode Arjestment",
//     "Electrode Brakage Due to Electrical Problem",
//     "Electrode Breakage",
//     "Electrode Breakage in LRF#1",
//     "Electrode Broken Due to Jerk So Power On Delay",
//     "Electrode Broken So Electrode Fall in Bath So Decarburisation Delay",
//     "Electrode Broken in LRF#2",
//     "Electrode Change",
//     "Electrode Change & EBT Cover Jan Cleaning",
//     "Electrode Change & Rest Adjusted",
//     "Electrode Change Delay Due To Single Crane Operation",
//     "Electrode Change Delay Due To Unskilled Crane Operator",
//     "Electrode Change With Single Crane",
//     "Electrode Change With Single Crane Due to WCC Cable Change in EAF#2",
//     "Electrode Changed",
//     "Electrode Changes",
//     "Electrode Changing Delay Due To Stair Not Ready",
//     "Electrode Chanhge",
//     "Electrode Declamping Hose Change",
//     "Electrode Declamping Problem",
//     "Electrode Declamping SS Pipe Leakage",
//     "Electrode Down Problem",
//     "Electrode High Limit Not Show",
//     "Electrode Holder Problerm",
//     "Electrode Load Not Taken In LRF#1 So Electrode Adjutment",
//     "Electrode Not Coming Down",
//     "Electrode Not Down Automatic",
//     "Electrode Packing So FC Hold",
//     "Electrode Placing Stand Not Ready",
//     "Electrode Regulation Problem",
//     "Electrode Rise Slow",
//     "Electrode Rising Slow",
//     "Electrode Slip",
//     "Electrode Slipped",
//     "Electrode Slipping",
//     "Electrode Slow Rising",
//     "Electrode Stand Broken",
//     "Electrode Stand Daamged",
//     "Electrode Sticker Clean",
//     "Electrode Top Limit Not Working",
//     "Electrode Valve Not Opening So Electrode Change Delay",
//     "Electrode addition",
//     "Electrode adjusted",
//     "Electrode adjustment",
//     "Electrode change",
//     "Electrode changed",
//     "Electrode holder got sparked",
//     "Electrode#3 Broken So Changed",
//     "Electrode_Breakage",
//     "Electrode_Change",
//     "Electrode_StickerClean",
//     "Electrode_adjustment",
//     "Electroide Change",
//     "Emergency On Belt",
//     "Emergency on KM038 N KM040 So FC Hold",
//     "Emergency on Material Feeding Belt",
//     "Emergency on Material Feeding Belt At EAF#2 so Power On Delay",
//     "Emission Control Due To V VIP Visit",
//     "Empty Terpedo So Charging Delay",
//     "Empty Torpedo Not Remove So HM Delay",
//     "End Brick Erored So EBT Filling Delay",
//     "End Bricks Condition Poor Lancing Done",
//     "End Bricks Eroded",
//     "End Bricks Eroded So Repaire Done",
//     "End Bricks Error",
//     "End Flapper Gap Adjustment",
//     "Extra Heats at LRF Side So Ladle Delay",
//     "Extra Time of Process Due To Wash Heat For Fettling",
//     "F/C Hold Due to Communication Problem",
//     "F/C Puncture",
//     "F/C Tilting Back Problem",
//     "F1 Stand Calibration Problem",
//     "FC Back Tilter Problem",
//     "FC Back Tilting Problem",
//     "FC Back Tilting Very Slow",
//     "FC Breaker & Shell Cooling Alarm Two Time",
//     "FC Breaker Medium Voltage Alarm",
//     "FC Chute Jam So Jam Cleaning",
//     "FC Delta Changed",
//     "FC Hand Over To MMD  For Cooling Ring Work",
//     "FC Hold  For LM37 & LM39 Tripping",
//     "FC Hold Due to Billet Caster B/D So Welding Done",
//     "FC Hold Due to Combustion Chamber Water Circulation Problem",
//     "FC Hold Due to E-3 Slip",
//     "FC Hold Due to Lance Hose out fitting",
//     "FC Hold Due to No Water Flow From Pump House-2 ( Pump House Incommer Tripped )",
//     "FC Hold For Mast Bolt Tightening",
//     "FC Inspection",
//     "FC Leakage From Cojet#1 Area",
//     "FC Leakage From Cojet#2 Area",
//     "FC Movement Problem",
//     "FC Nose Area Down So EBT Filling",
//     "FC Observation",
//     "FC Observation So Power on Delay",
//     "FC Roof Structure Fall Down",
//     "FC Roof Up Problem",
//     "FC Tilter Not Working Properly",
//     "FC Tilting Back Problem",
//     "FC Tilting Problem",
//     "FC Unlock Problem",
//     "FC hold due to poor suction",
//     "FC#3 Shell Change So Top Puring Donne",
//     "FES Not Wrking",
//     "Fastning#2 Cooling Water Minimum Flow",
//     "Fc Hold For Taping Ladle",
//     "Fc Inspection",
//     "Feeding Belt Tripping",
//     "Feeding Chute Concent Malfunction",
//     "Feeding Chute In Out Problem",
//     "Feeding Chute Jam Due To Steel Net Found",
//     "Feeding Chute Jam So Cleaning Done",
//     "Feeding Chute Leakage Material Fall Over Bay Pannel & EBT Cover Get Jam",
//     "Feeding Chute in Limit Issue",
//     "Feeding Hopper Jam",
//     "Felting Mass Stuck in EBT",
//     "Fetting & EBT Repair",
//     "Fetting Done",
//     "Fetting Mechine N/W So Delay",
//     "Fettling  Done",
//     "Fettling & EBT Repaire",
//     "Fettling & EBT Repaired",
//     "Fettling & EBT Repaired Done",
//     "Fettling & Soaking Done",
//     "Fettling ( Fettling Machine Not Working ) So Power on Delay",
//     "Fettling Done",
//     "Fettling Done & EBT Repaired",
//     "Fettling Machine N/W",
//     "Fettling Machine Not Working",
//     "Fettling Machine Not Working Properly",
//     "Fettling Mass Struck In Pipe",
//     "Fettling Mass given in slope",
//     "Fettling Not Done",
//     "Fettling Planned But Fettling Machine N/W",
//     "Fettling done",
//     "Fix Elbow Adjusted So Delta Change Delay",
//     "Fix Elbow Welding",
//     "Fixed Elbow Leakage Welding",
//     "Flame Guard Welding Done",
//     "Flapper Adjustment",
//     "Flapper Adjustment Problem",
//     "Flapper Bolt Tight",
//     "Flapper Change",
//     "Flapper Checking",
//     "Flapper Closing Problem Due to Some Waste Material",
//     "Flapper Closing Proxy Adjustment",
//     "Flapper Cylinder Change",
//     "Flapper DC Valve Coil Displaced",
//     "Flapper Gap Adjust",
//     "Flapper Gap Adjusted",
//     "Flapper Gap Adjustment",
//     "Flapper Movement & Gap Adjustment",
//     "Flapper Movement Problem",
//     "Flapper Not Operated",
//     "Flapper Oiling Work",
//     "Flapper Open Close Problem",
//     "Flapper Open/ Close Issue",
//     "Flapper Operating Air Pressure Was Not As Per Required",
//     "Flapper Unlock Problem",
//     "Floor Spectro Not Available",
//     "Flux Over Fedding",
//     "Force Table Deleted",
//     "Foreign Material Found In Hooper So Chute Jam",
//     "Frequently Trip",
//     "Fuel Pressure Drop",
//     "Fuel Pressure Low So Process Delay",
//     "Fume Extraction Problem",
//     "Furnace Inspection",
//     "Furnace Inspection Due TO Ramming Mass Poor",
//     "Furnace Movement Problem",
//     "Furnace Observation",
//     "Furnace Tilter Problem",
//     "Furnace Tilting Issue",
//     "Furnace Unlock Problem",
//     "Gap Adjustment",
//     "Gap Between Delta & electrode",
//     "Gradder N/A So Tapping Ladle Delay",
//     "Gunning & Top Pouring",
//     "Gunning Done",
//     "Gunning done",
//     "Guuning Done",
//     "HM 100% Weight So Pouring Delay",
//     "HM 100% Weightment So Pouring Delay",
//     "HM Bay DSLTrip",
//     "HM Crane #102  B/D",
//     "HM Crane #103 B/D",
//     "HM Crane#103 Under Maintenance",
//     "HM DSL Crane Stop",
//     "HM DSL Trip",
//     "HM Delay Due to Loco B/D",
//     "HM Delay Due to Loco Break Down",
//     "HM Delay Due to Torpedo B/D",
//     "HM Delay from HMDS",
//     "HM Delivery Slow",
//     "HM Delivery Slow Due to Only  3 Loco",
//     "HM High Silicon Process Delay",
//     "HM High Silicon So Process Delay",
//     "HM LTC Civil Foundation Damage",
//     "HM Ladle Hook Not Attached Properly So Power On Delay",
//     "HM Ladle Jam",
//     "HM Ladle Jam So Top Pouring",
//     "HM Ladle Jam So Top Pouring Done",
//     "HM Ladle Mouth Jam",
//     "HM Ladle Mouth Jam So Power On Delay",
//     "HM Ladle Mouth Jam So Top Pouirng",
//     "HM Ladle Mouth Jam So Top Pouring",
//     "HM Ladle Mouth Jam So Top Pouring Done",
//     "HM Ladle Mouth Jam SoTop Pouring",
//     "HM Ladle No-7 Lip Jam So Top Pouring Done",
//     "HM Ladle Shortage 17 No Ladle Out",
//     "HM Ladle Shortage So Top Pouring",
//     "HM Ladle Slow Rise",
//     "HM Ladle Tilter B/D",
//     "HM Ladle Tilter N/W",
//     "HM Ladle Tilter N/W So Top Pouring",
//     "HM Ladle Tilter Slow Working",
//     "HM Ladle Trolly Trip",
//     "HM Ladle#17 Lifting Hook Bend",
//     "HM Ladle#17 Out So Top Pouring",
//     "HM Ladle#17 Out So Top Pouring Done",
//     "HM Less & High Silicon",
//     "HM Low Temp",
//     "HM Low Temprature",
//     "HM N/A So Maintaintace Work Done",
//     "HM Not Available",
//     "HM Not Available & High Silicon in HM",
//     "HM Not Available at Pouring Pit-1",
//     "HM Pouring Delay",
//     "HM Pouring Delay Due to Hook Fall Down",
//     "HM Pouring Delay From PIT",
//     "HM Pouring Pit#2 Under B/D Due to Torpedo#12 Tilting Back towards BF Side",
//     "HM Pouring delay",
//     "HM Shortage",
//     "HM Temp Low",
//     "HM Temp Low So Top Pouring",
//     "HM Temp. Low So Top Pouring Done",
//     "HM Temperature Low",
//     "HM Temperature Low So Top Pouring",
//     "HM Temprature Low",
//     "HM Temprature Low So Top Pouring",
//     "HM Temprature Low So Top Pouring Done",
//     "HM Tilter B/D",
//     "HM Tilter Cylinder Leakage",
//     "HM Tilter Lifting",
//     "HM Tilter Movement Very Slow",
//     "HM Tilter N/W",
//     "HM Tilter N/W So Top Pouring",
//     "HM Tilter N/W So Top Pouring Done",
//     "HM Tilter Not Ready",
//     "HM Tilter Not Rise",
//     "HM Tilter Not Working",
//     "HM Tilter Not Working So Top Pouring",
//     "HM Tilter Raise Very Slow",
//     "HM To HMDS Taken",
//     "HM Top Pouring",
//     "HM Top Pouring Done",
//     "HM Trolly B/D",
//     "HM Trolly Not Working",
//     "HM Trolly Track Displaced So Waiting For HM",
//     "HM Trolly Under Electrical Maintenance & HM Taken In HM Trolly#4",
//     "HM Trolly#3 B/D",
//     "HM Trolly#3 Not Working",
//     "HM Trolly#4 B/D",
//     "HM Trolly-3 B/D",
//     "HM Troly Under Maintaince",
//     "HM Weighing & Lifting Delay",
//     "HM Weighing & Shifting Delay",
//     "HM Weighment & Lifting Delay",
//     "HM Weighment & Shiftting Delay",
//     "HM Weighning & Pouring Delay",
//     "HM Weighning & Shifting Delay",
//     "HM Weight & Pouring Delay",
//     "HM Weighting & Shifting Delay",
//     "HM Weightment & Lifting Delay",
//     "HM Weightment & Placement Delay",
//     "HM ladle Mouth Jam",
//     "HM ladle Mouth Jam So Top Pouring",
//     "HM tilter not working",
//     "HM top pouring done",
//     "HM_LadleMouthJam",
//     "HM_LadleMouthJam So Top Pouring Done",
//     "HPP Pump & Cooling Filtering Pump Trip",
//     "HPP Trip",
//     "HPP Trip Frequently",
//     "HRR Pump Trip",
//     "HT/LT Power Trip So FC Hold",
//     "Hanger Slow",
//     "Hanger Stop",
//     "Hanger Trip",
//     "Header Leakage",
//     "Header Roof & Elbow Welding & Cojet#2 Burner Change",
//     "Heat Lift To CSP So Tapping Ladle Delay",
//     "Heat Lifted From Lrf-5 To VD So Ladle Delay",
//     "Heat Not Taken Timely",
//     "Heat Return Due To Tundish Not Centre",
//     "Heat Returned From Billet Caster",
//     "Heat Shifting By  LRF-4 To LRF-1 So Ladle Delay",
//     "Heat Shifting So Ladle Delay",
//     "Heat Shitting by Crane So Tapping Ladle Delay",
//     "Heavy Dust Fall from Crane So Electrode Change Delay",
//     "Hhigh Silicon in HM",
//     "Hi Mn Heat So CSP Speed Slow",
//     "High Mn Stracture Grade Planned So Ladle delay",
//     "High Phosphorus So Poor Quality Of Lime",
//     "High Silicon",
//     "High Silicon So FC Hold",
//     "High Silicon So Process Delay",
//     "High Slicon",
//     "Hooper Jam Due To Big Size Of Flux",
//     "Hooper Jam Due To Over Size Lime",
//     "Hopper Base Structure Damage Due to Rotating chute mannual Operated",
//     "Hopper Jam",
//     "Hopper Jam & Hydraulic Trip",
//     "Hopper Jam 3 Times",
//     "Hopper Jam Due To Over Size Lime",
//     "Hopper Jam Due to Iron Piece Inside",
//     "Hopper Jam Due to Lower Chute Opening Narrow So Metal Sticking",
//     "Hopper Jam Due to Over Size Flux",
//     "Hopper Jam Due to Over Size Lime",
//     "Hopper Jam Due to Poor Quality Lime",
//     "Hopper Jam Due to Steel Sheet Found in Hopper",
//     "Hopper Remove and Cleaning",
//     "Hopper Welding",
//     "Hose Change",
//     "Hose Changed",
//     "Hot Metal Transfer Car Not Working",
//     "Housing Plate Damage",
//     "Housing Plate Damage So Welding",
//     "Hydralic Trip",
//     "Hydraulic Communication Fail",
//     "Hydraulic Cylinder Observation",
//     "Hydraulic Leakage",
//     "Hydraulic Leakage So Pipe Line Welding",
//     "Hydraulic Leakage So Top Pouring Done",
//     "Hydraulic Leakage in Mill",
//     "Hydraulic Line Leakage Arresting Job",
//     "Hydraulic Mast Bolt Tight",
//     "Hydraulic Minimum Oil Level",
//     "Hydraulic Not Working Minimum Oil Level",
//     "Hydraulic Oil Leakage",
//     "Hydraulic Oil Leakage So F/C Hold",
//     "Hydraulic Oil Level Alarm",
//     "Hydraulic Oil Level Low",
//     "Hydraulic Oil Temp. Increase",
//     "Hydraulic Pressure Pump Trip",
//     "Hydraulic Problem So Backlog",
//     "Hydraulic Problem So Tilter N/W",
//     "Hydraulic Problem So Top Pouring",
//     "Hydraulic Pump Trip",
//     "Hydraulic PumpTrip",
//     "Hydraulic System Stop Due To Minimum Pressure",
//     "Hydraulic System Trip",
//     "Hydraulic System Tripped",
//     "Hydraulic Trip",
//     "Hydraulic Trip Due to Minimum Oil Level",
//     "Hydraulic Trip So FC Hold",
//     "Hydraulic pressure low",
//     "Hydraulic pump not ready",
//     "Hydraulic_System",
//     "Hydrolic Trip",
//     "ID Fan Bag House Diff Pressure Increase",
//     "ID Fan Not Working",
//     "ID Fan Speed Low Suction Problem",
//     "ID Fan Stop",
//     "ID Fan Stop So FC Hold",
//     "ID Fan Trip",
//     "ID Fan#3 Stop",
//     "ID#17 Hook Damage",
//     "Inclinometer Problem",
//     "Infufficient Power",
//     "Inlet Duct  Elbow Leakage Welding",
//     "Instrument Hang",
//     "Insufficent Power",
//     "Insufficient Power",
//     "Insuffucient Power",
//     "Jam Because Pin Broken So Top Pouring Done",
//     "Jam Cleaning",
//     "Jam Ladle So Top Pouring",
//     "Jam Removal",
//     "Joy Sticks Not Working Smoothly",
//     "KM#28 Over Feeding",
//     "KM-37 Motor Trip",
//     "KM-38 & KM-40 Stop",
//     "KM-38 Motor Trip",
//     "KRL Slagpit Cleaning Delay Due to Loader B/D",
//     "KSR Loader  BreakDown In Slagpit",
//     "KSR Slagpit Cleaning Delay",
//     "KT Coke 5 & 6 Not Working",
//     "KT Coke Cleaning",
//     "KT Coke Flow Not Stopped",
//     "KT Coke Hose Changed& Nicco Jam Cleaning",
//     "KT Coke Jam",
//     "KT Coke Jam & Hydraulic Trip",
//     "KT Coke Jam Cleaning",
//     "KT Coke Leakage So Change",
//     "KT Coke Not Working",
//     "KT Coke Roof In Problem",
//     "KT Coke#06 Jammed",
//     "KT Dispenser Pressure Drop",
//     "KT Lance #01 Fitting Change Done",
//     "KT Lance Change",
//     "KT Lance Shroud Hose Change",
//     "KT Machine Pressure Problem",
//     "KT Not Working",
//     "KT Oxygen Valve Not Operate",
//     "KT Pressure Zero",
//     "KT#05 & 06 Jam So Cleaning Done",
//     "KT#06 Hose Leakage So Change",
//     "KT#06 Water Leakage",
//     "KT#1 & KT#2 Back Pressure",
//     "KT#1 LPG Hose Brust So Change",
//     "KT#1 Lance Changed",
//     "KT#1 Lance Leakage",
//     "KT#1 Lance Not Working",
//     "KT#1 Main Hose Change",
//     "KT#1 Oxygen Hose Leakage",
//     "KT#1 Shroud & Main Hose Leakage So Decarburization Problem",
//     "KT#2 Lance Change",
//     "KT#2 Lance Jam & Back Fire",
//     "KT#2 Lance NRV Change",
//     "KT#2 Lance Stop Many Times",
//     "KT#2 Oxygen Lance Change",
//     "KT#2 Oxygen Not Running",
//     "KT#3 Hose Change",
//     "KT#3 Hose Leakage",
//     "KT#3 LPG Hose Change",
//     "KT#3 LPG MS Pipe Brust",
//     "KT#3 Lance Change",
//     "KT#3 Lance Change Cooling Ring Work & Hose Change",
//     "KT#3 Oxygen Not Working",
//     "KT#3 main Oxygen Hose Change",
//     "KT#5 Coke Cleaning",
//     "KT#5 Hose Jam Cleaning",
//     "KT#6 Coke Cleaning",
//     "KT#6 Injection Fixing",
//     "KT#6 Maintanance Work",
//     "KT-01 Oxygen Hose Change",
//     "KT-05 Injecter Jam Cleaning",
//     "KT-06 Coke Jam Cleaning",
//     "KT-06 Coke Leakage",
//     "KT-06 Hose Leakage So Wraping Done",
//     "KT-06 Jam Cleaning",
//     "KT-1 Cooling Hose Leakage",
//     "KT-1 Lance Change",
//     "KT-1 Lance Changed",
//     "KT-1 Lance Hose Pipe Changed",
//     "KT-1 Lance Jam",
//     "KT-1 Lance Not Working",
//     "KT-1 Lance Oxygen Hose Leakage So-2 Lance Running So Process Delay",
//     "KT-1 NRV Changed",
//     "KT-1 Oxygen Hose & ARM No-3 Declaming Hose Change",
//     "KT-1 Oxygen Hose Change",
//     "KT-1 Oxygen Hose Damage",
//     "KT-1 Stand Platform Welding",
//     "KT-2 Lance NRV Change",
//     "KT-2 Lance Not Working",
//     "KT-2 Main Oxygen Hose Change",
//     "KT-2 Not Running",
//     "KT-2 Oxygen Hose Change",
//     "KT-2 Oxygen Lance Changed",
//     "KT-2 Oxygen Not Working",
//     "KT-2 Oxygen Valve Not Open",
//     "KT-3 Hose Change",
//     "KT-3 Hose Changed",
//     "KT-3 Lance Change",
//     "KT-3 Lance Changed",
//     "KT-3 Lance Replaced",
//     "KT-3 Not Running",
//     "KT-3 Oxygen Lance Change",
//     "KT-5 Coke Hose Leakage",
//     "KT-5 Coke Jam Cleaning",
//     "KT-5 Jam Cleaning",
//     "KT-5 Repaire",
//     "KT-6 Coke Injection Change",
//     "KT-6 Jam Cleaning",
//     "KT-6 Jam So Cleaning Done",
//     "KT-6 Leakage So Tapping Track Jam",
//     "KT2 Not Running",
//     "L Pipe Not Ready",
//     "L pipe not ready so tapping delay",
//     "LF-2 Cu pad Leakage",
//     "LM 37 & 39 Pull Cord Applied",
//     "LM 38 Belt Trip",
//     "LM 39 & 37 Trip",
//     "LM-20 DRI Bunker Over Feeding So FC Jam",
//     "LM-40 Trip",
//     "LM38 and 40 Trip",
//     "LOCO B/D So HM Delay",
//     "LPG & Nitrogen Pressure Drop",
//     "LPG Connected",
//     "LPG Hose Brust So Change",
//     "LPG Hose Change",
//     "LPG Hose Leakage",
//     "LPG Line Converted To Nitrogen Due To Shortage Of LPG",
//     "LPG Pressure Drop",
//     "LPG Pressure Low",
//     "LPG Pressure Suddenly Raise",
//     "LPG Pressure low",
//     "LPG Presure Drop",
//     "LPG Trip So Cojet Not Ready",
//     "LRF B/D",
//     "LRF Crane Busy",
//     "LRF Crane DSL Off",
//     "LRF Heat Not Planned",
//     "LRF Logistic Missplanning",
//     "LRF Logistic So Tapping Ladle Delay",
//     "LRF Mechanical Heating of Four Days after that see the ladle condition Very Cold",
//     "LRF Mechanical Ladle-29 Pin Out So Ladle Delay",
//     "LRF Mechanical Nozzle Filling Plateform B/D",
//     "LRF Mechanical Tapping Track Problem",
//     "LRF Mechanical-Tapping Trolly B/D",
//     "LRF Miss Planning",
//     "LRF Miss operation Crane Damaged LRF#5 Structure So Ladle Shifting Delay",
//     "LRF Planning",
//     "LRF Planning  Billet Heat",
//     "LRF Planning Ladle Inter Change",
//     "LRF Planning So Ladle Delay",
//     "LRF Planning So Tapping Ladle Delay",
//     "LRF Tapping Trolly Not Working",
//     "LRF#01 Trolly B/D",
//     "LRF#03 Electrode  Breakage",
//     "LRF#1 B/D",
//     "LRF#1 B/D So Arm Regulation Problem So Billet Caster Sq Break",
//     "LRF#1 Electrode Got Slip in Ladle So Carbon Become Out of Range",
//     "LRF#1 Electrode Got Slip in Ladle So Crane Engaged For Lifting Electrode",
//     "LRF#1 Trolly B/D So FC Hold",
//     "LRF#1 Trolly Jam So Caster#2 Abort M/W Ladle Delay",
//     "LRF#2 B/D",
//     "LRF#2 B/D So Tapping Ladle Delay",
//     "LRF#2 Break Down",
//     "LRF#2 Breakdown",
//     "LRF#2 Electrode Change",
//     "LRF#3 B/D",
//     "LRF#3 B/D So Power On Delay",
//     "LRF#3 Breaker Problem So Heat Shift LRF#3 to LRF#1",
//     "LRF#3 Purging Fail",
//     "LRF#3 Trolly Problem So Ladle Delay",
//     "LRF#4 B/D",
//     "LRF#4 Roof Lifting Chain Broken",
//     "LRF#4 Stop Due To Metalic Jam",
//     "LRF#4 Trolly B/D",
//     "LRF#4 Trolly Jam So Crane Engaged In Heat Shifting To LRF#2",
//     "LRF#4 Trolly Movement Problem So Tapping Ladle Delay",
//     "LRF#5 Breakdown",
//     "LRF-2 Phase#2 Electrode Broken So Crane Engage In Electrode Removal",
//     "LRF-2 Roof Change",
//     "LRF-3 B/D",
//     "LRF-3 Roof Lifting Problem",
//     "LRF-3 Tapping Trolly Movement Problem",
//     "LRF-4 B/D",
//     "LRF-4 B/D So Ladle Delay",
//     "LRF-4 Roof Lifting Chain  Broken",
//     "LRF-4 Trolly B/D",
//     "LRF-5 Transformer Problem From MRSS",
//     "LT Car  Stop",
//     "LT Car Breakdown",
//     "LT Car Gear Box Free",
//     "LT Car Gear Box Problem",
//     "LT Car Movement Problem",
//     "LT Car Movement Problem Due To Motor Trip",
//     "LT Car N/W Due To Ladle Gera Box Problerm",
//     "LT Car Trip",
//     "LT Car Trip Due To Gear Box Housing Bolt Loose",
//     "LT Trip",
//     "LTC B/D",
//     "LTC Break Problem",
//     "LTC Breaker Issue",
//     "LTC Car Centre Problem",
//     "LTC Car Emergency Stop",
//     "LTC Car Was Not Coming OutSide",
//     "LTC Limit Sense Problem",
//     "LTC Movement Problem",
//     "LTC Not Working After Tapping",
//     "LTC Out Problem",
//     "LTC Pickup Position Issue So Delay In Locking Furnace",
//     "LTC Problem",
//     "LTC Track Jam So Ladle Not Getting Out So Power On Delay",
//     "LTC Track Welding So Ladle Out Delay",
//     "LTC Trip",
//     "Lab Limit Not Press",
//     "Lab Report Delay",
//     "Laddle Patching Done",
//     "Ladel#38 Punctured",
//     "Ladle  Delay Due To Plug Change",
//     "Ladle Back Portion Problem So Ladle Delay",
//     "Ladle Bell Drop On Tilter So Top Pouring Done",
//     "Ladle Bottom Jam So Bottom Cleaning Delay",
//     "Ladle Car Tapping Position Sensor Problem",
//     "Ladle Center Problem",
//     "Ladle Centering Problem",
//     "Ladle Delay  Due to Plug Change",
//     "Ladle Delay Delay to Plug Change",
//     "Ladle Delay Due Jam Cleaning",
//     "Ladle Delay Due Plug Change",
//     "Ladle Delay Due To Electrode Adjust In LRF",
//     "Ladle Delay Due To Inner Nozzle Change",
//     "Ladle Delay Due To Inner Plate Change",
//     "Ladle Delay Due To Jam Cleaning",
//     "Ladle Delay Due To Lip Jam Cleaning",
//     "Ladle Delay Due To Missplanning",
//     "Ladle Delay Due To Nozzel Cleaning",
//     "Ladle Delay Due To Nozzle Change",
//     "Ladle Delay Due To Nozzle Jam",
//     "Ladle Delay Due To Nozzle Patching",
//     "Ladle Delay Due To Plate Change",
//     "Ladle Delay Due To Plug Change",
//     "Ladle Delay Due To Plug Change & Purging Fail",
//     "Ladle Delay Due To Plug Changed",
//     "Ladle Delay Due To Plug Patching Done",
//     "Ladle Delay Due To Purging Fail",
//     "Ladle Delay Due To Purging Fail IN LRF",
//     "Ladle Delay Due To Purging fail",
//     "Ladle Delay Due To Slag Found In Nozzle",
//     "Ladle Delay Due To plug Change",
//     "Ladle Delay Due Unskill Crane Operator & Walky Man",
//     "Ladle Delay Due to  Plug Change",
//     "Ladle Delay Due to CSP-2 Mature",
//     "Ladle Delay Due to Electrode Change in LRF",
//     "Ladle Delay Due to Jam Cleaning",
//     "Ladle Delay Due to LRF#5 Hydraulic Problem",
//     "Ladle Delay Due to Ladle Lip Jam Cleannig",
//     "Ladle Delay Due to Lip Jam",
//     "Ladle Delay Due to Lip Jam Cleaning",
//     "Ladle Delay Due to Lip Jam Remove",
//     "Ladle Delay Due to Nozle Change",
//     "Ladle Delay Due to Nozzle Change",
//     "Ladle Delay Due to Only-3 Stand Running",
//     "Ladle Delay Due to Plate  Change",
//     "Ladle Delay Due to Plate Change",
//     "Ladle Delay Due to Plug  Change",
//     "Ladle Delay Due to Plug Change",
//     "Ladle Delay Due to Plug Changed",
//     "Ladle Delay Due to Purging Fail",
//     "Ladle Delay DueTo Plug Change",
//     "Ladle Delay Duet To Plug Change",
//     "Ladle Delay in EAF#2 So Both FC Tap Same Time So Crane Engage in FC-2",
//     "Ladle Freeboard Become Red Hot",
//     "Ladle Inner Change So Tapping Ladle Delay",
//     "Ladle Jam",
//     "Ladle Jam Cleaning",
//     "Ladle Jam Cleaning So T/L Delay",
//     "Ladle Jam Cleaning So Tapping Ladle Delay",
//     "Ladle Jam Due to Foreign Material in Nozzle",
//     "Ladle Jam Remove",
//     "Ladle Jam Removed",
//     "Ladle Jam SO Top Pouring Done",
//     "Ladle Jam So Top Pouring",
//     "Ladle Jam So Top Pouring Done",
//     "Ladle Jam Top Pouring",
//     "Ladle Lip  Cleaning",
//     "Ladle Lip Jam",
//     "Ladle Lip Jam Cleaning",
//     "Ladle Lip Jam Remove",
//     "Ladle Lip Jam So Cleaning Done",
//     "Ladle Lip Jam So Top Pouring Done",
//     "Ladle Mouth Jam",
//     "Ladle Mouth Jam So Top Pouring",
//     "Ladle Mouth Jam So Top Pouring Done",
//     "Ladle Mouth Remove So Tapping Ladle Delay",
//     "Ladle Movement Problem",
//     "Ladle No-15 Jam So Top Pouring",
//     "Ladle No-21 Bricks Collapse So Ladle Delay",
//     "Ladle No-26 Down and Nozzle Change",
//     "Ladle No-35 Pin Out",
//     "Ladle No-37 Purging Fail",
//     "Ladle No-38 Purging Fail",
//     "Ladle No.1 Top Pouring Done",
//     "Ladle Not Clean So Ladle Delay",
//     "Ladle Not Ready",
//     "Ladle Not ready so FC hold",
//     "Ladle Nozzle Cleaning Done",
//     "Ladle Nozzle Jam Cleaning",
//     "Ladle Patching",
//     "Ladle Patching Done",
//     "Ladle Pin Out So Ladle Delay",
//     "Ladle Preparation Delay",
//     "Ladle Preparation Stand Down at LRR Side So Ladle Delay",
//     "Ladle Puncture So HM Top Pouring",
//     "Ladle Purging Fail",
//     "Ladle Purging Fail So Tapping Ladle Delay",
//     "Ladle Purging fail So Tapping Ladle Delay",
//     "Ladle Ready for Tapping but Crane Engaged by LRF",
//     "Ladle Red Hot So Ladle  not ready",
//     "Ladle Shortage",
//     "Ladle Shortage So Delay",
//     "Ladle Shortage So Tapping Ladle Delay",
//     "Ladle Spout Jam So Top Pouring Jam",
//     "Ladle Sproud Jam So Top Pouring Done",
//     "Ladle Tail Displaced So Hook Attcahing Problem",
//     "Ladle Top Jam Cleaning",
//     "Ladle Trolly Car Stop",
//     "Ladle delay Due To Plug Change",
//     "Ladle delay Due to Plate Change",
//     "Ladle delay Due to Plug Change",
//     "Ladle was not ready",
//     "Ladle#09 Hook Fall Down So Power On Delay",
//     "Ladle#14 Purging Fail",
//     "Ladle#14 Purging Fail So Ladle Delay",
//     "Ladle#15 Mouth Jam",
//     "Ladle#16 Jam So Door Launder Top Pouring",
//     "Ladle#16 Jam So Top Pouring",
//     "Ladle#17 Jam So Top Pouring",
//     "Ladle#17 Jam So Top Pouring Done",
//     "Ladle#17 Mouth Jam So Top Pouring",
//     "Ladle#17 Plug Change",
//     "Ladle#17 Spout Jam So Top Pouring",
//     "Ladle#17 Tail Bend",
//     "Ladle#18 Slide Gate Change",
//     "Ladle#2 Purging Fail",
//     "Ladle#20 &23 Plug Change In Same Time So Ladle Delay",
//     "Ladle#20 Plug Change",
//     "Ladle#20 Slide Gate Broken",
//     "Ladle#21 Purging Fail",
//     "Ladle#21 Slide Gate Close During Operation",
//     "Ladle#3 Purging Fail",
//     "Ladle#31 Down So Ladle Delay",
//     "Ladle#31 Purging Fail So Ladle Delay",
//     "Ladle#32 Purging Fail",
//     "Ladle#32 Purging Fail So Tapping Ladle Delay",
//     "Ladle#33 Purging Fail",
//     "Ladle#35 Tunion Ring Jam So Tapping Ladle Delay",
//     "Ladle#38 Brick Collaps",
//     "Ladle#4 Down So Ladle Delay",
//     "Ladle#4 Not Open In CSP-1",
//     "Ladle#6 Tunion Bolt Damage",
//     "Ladle-15 Spout Jam",
//     "LadleDelay Due to Plug Change",
//     "Lalde Delay Due To Jam Cleaning",
//     "Lance #01 Surrounding House Changed",
//     "Lance Jam So Change",
//     "Lance Not Working",
//     "Lance#1 Oxygen Hose Change C Panel Leakage Observation",
//     "Lance#2 Jacket Leakage So Change",
//     "Lance#2 Jam",
//     "Lance-2 Problem",
//     "Lance-2 back pressure high",
//     "Lance-3 Changed",
//     "Lancing Done",
//     "Lancing Pipe Broken",
//     "Lancing Pipe Leakage",
//     "Lancing Pipe Not Ready",
//     "Launader Jam So Top Pouring",
//     "Launder Area Plate Change Patching and Gunning",
//     "Launder Broken So Top Pouring Done",
//     "Launder Car Trip",
//     "Launder Cleaning Platform Not Available",
//     "Launder Condition Poor So Top Pouring Done",
//     "Launder Eroded So HM Top Pouring Done",
//     "Launder Got Puncture So Top Pouring Done",
//     "Launder Header Leakage",
//     "Launder Jam & Roof Header Leakage So Top Pouring",
//     "Launder Jam Remove for Shell Changed",
//     "Launder Jam So Top Pouirng",
//     "Launder Jam So Top Pouring",
//     "Launder Jam So Top Pouring Done",
//     "Launder Joint Eroded",
//     "Launder Joint Erroded So HM Top Pouring Done",
//     "Launder Joint Leakage So HM Top Pouring",
//     "Launder Leakage",
//     "Launder Leakage So HM top Pouring",
//     "Launder Leakage So Top Pouring",
//     "Launder Lifting Problem",
//     "Launder N/A So Top Pouring",
//     "Launder N/A So Top Pouring Done",
//     "Launder N/W So HM Top Pouring Done",
//     "Launder N/W So Top Pouring",
//     "Launder N/W So Top Pouring Done",
//     "Launder Not Ok So Top  Pouring",
//     "Launder Not Running So Top Pouring",
//     "Launder Not Running So Top Pouring Done",
//     "Launder Not Working",
//     "Launder Not Working So Top Pouring",
//     "Launder Panel Leakage So Launder Area Inspection Done",
//     "Launder Panel Leakage So Top Pouring",
//     "Launder Panel Leakage So Welding",
//     "Launder Pannel Leakage So Pannel changed",
//     "Launder Pannel Puncher So Pannel Changed",
//     "Launder Plate Change",
//     "Launder Platform Not Ready So Unable to Launder Jam Cleaning",
//     "Launder Puncture",
//     "Launder Puncture  So Top Pouring",
//     "Launder Puncture So Gunning Done",
//     "Launder Puncture So HM Top Pouring Done",
//     "Launder Puncture So Hm Top Pouring",
//     "Launder Puncture So Top Pouring",
//     "Launder Puncture So Top Pouring Done",
//     "Launder Slow Lifting",
//     "Launder Stand Plateform Not Ready",
//     "Launder Unavailable",
//     "Launder UnavailableTop Pouring Done",
//     "Launder Weak So Top Pouring",
//     "Launder leakage",
//     "Launder not Running So Top Pouring Done",
//     "Leap Jam Removed",
//     "Less HM",
//     "Less HM So Effective Delay",
//     "Less HM So Process Delay",
//     "Less HM So process delay",
//     "Less HM taken",
//     "Less Quantity Of Tapping Ladle",
//     "Level-2 Not Working & No Communication from Lab",
//     "Lifting Cylinder Hydraulic Line Leakage So FC Stop",
//     "Lifting Failed Furnace Tilt to Deslaging Side-12 Degree",
//     "Lime & DRI Over Fettling",
//     "Lime Conveyor Belt Broken So Lime Shortage",
//     "Lime KM-32 Over Fitting",
//     "Lime Run Out",
//     "Lime Shortage",
//     "Lime quality poor",
//     "Lime quality poor so de-phos delay",
//     "Lime_plant-Poor_quality_of_lime",
//     "Limit Problem",
//     "Line-2 Trip From Grid So MD Given",
//     "Line-A Zone#6 Swivel Problem & Bridge Collapse",
//     "Lip Jam & Plug Change So Ladle Delay",
//     "Lip Jam Cleaning",
//     "Lip Jam Remove So Ladle Delay",
//     "Lip Jam So Tapping Ladle Delay",
//     "Lip Jam So Top Pouring",
//     "Lock Unlock Check",
//     "Loco B/D In Main Line So HM Delay",
//     "Loco B/D So HM Delay",
//     "Logistic Disturb So Tapping Ladle Delay",
//     "Logistic Issue",
//     "Logistic Issue So Dephos Problem In FC-1",
//     "Logistic Miss Planning",
//     "Logistic Unplanned So Tapping Ladle Delay",
//     "Long Size Scarp Send by Scarp Yard So Charging Delay",
//     "Lounder Platfom not ready",
//     "Lounder support arm welding",
//     "Low Pressure So EBT Closing Problem",
//     "Low Temp HM So Top Pouring",
//     "Low Temp L/M Return from CSP So Tapping Ladle Delay",
//     "Low Temp So Top Pouring",
//     "Low Temp. & High Silicon",
//     "Low Temprature So LM Return So Ladle delay",
//     "Lower Chute Lekage So Welding Done",
//     "Lower Chute Misplaced So Hopper Many Time Jam",
//     "Lower Chute Welding",
//     "Lrf Planning",
//     "Lrf-2 B/D",
//     "Lrf-2 Electrode Break So Ladle Delay",
//     "Lrf-2 Electrode Jarking",
//     "Lrf-4 B/D",
//     "Ltc Track Jam",
//     "Lumar  2 Lance Jam So Chaged",
//     "Lumar Block#1 Water Leakge So Change",
//     "Lumar Lance Nozzle Change",
//     "Lumar Lance#3 Changed",
//     "Lumar#3 Lance Changed",
//     "MD Occurred",
//     "MGO Powder  Drop In FC",
//     "MRSS Breaker Trip",
//     "MRSS Not Clearness",
//     "MRSS Power Restriction Due to Line -2 Manitnance",
//     "MRSS Problem",
//     "Magnet Remove From Crane So Delay Charge Preparation",
//     "Main Hanger Slow",
//     "Main Hanger Slow Delay in Lifting HM",
//     "Main Hanger Trip",
//     "Main Hoist Rope &  Pully Damaged",
//     "Main Hoist Stop at HM Trolly No-2",
//     "Main Hoist Trip",
//     "Main Line LPG Hose Change",
//     "Main O2 Hose, O2 Shroud & LPG Hose Change",
//     "Mass Cooling Hose Work",
//     "Mast Cooling Alarm",
//     "Mast#2 Hydraulic Leakage",
//     "Mast#2 Seal Leakage So Seal Changing Done",
//     "Mast#3 Oil Leakage",
//     "Mast-2 Bottom Flange Bolt High",
//     "Masthead O2 Hed Alarm",
//     "Material Chute Jam",
//     "Material Feeding Belt Trip",
//     "Material Feeding Chute Jam",
//     "Material Feeding Hopper Jam Due to Bricks Struke in Hopper",
//     "Mediam Voltage Alaram",
//     "Medium Voltage Alaram",
//     "Medium Voltage Alarm",
//     "Medium Voltage Alarm From Switch Yard",
//     "Medium Voltage Alram",
//     "Metal Spillage In Both Line So Track Jam",
//     "Mill Problem So CSP Speed Slow",
//     "Mill Shutdown",
//     "Min Oil Level Triping",
//     "Mis Planning So Ladle Delay",
//     "Misplanning",
//     "Misplanning Of Crane",
//     "Misplanning Of Crane So Ladle Delay",
//     "Miss Handling By Crane Operator Cumbustion Chamber Water Leakage",
//     "Miss Logistic So Tapping Ladle Delay",
//     "Miss Planning By LRF",
//     "Miss Planning Ladle Due to Plate Change",
//     "Miss Planning Of Crane",
//     "Miss Planning Of Crane So Ladle Delay",
//     "Miss Planning of Operation",
//     "Missplanning By LRF",
//     "Missplanning By LRF Operation",
//     "Missplanning By LRF So Tapping Ladle Delay",
//     "Mn Increase During LRF Heat Process So Ladle Delay",
//     "Monthly Shutdown",
//     "Monthly_Shutdown",
//     "More Heat at LRF Bay So Ladle Delay",
//     "Mould Change",
//     "Mould Level Fluction",
//     "Mould Oscilation Problem So FC Hold",
//     "Mould Oscillation Problem So Phase#3 WCC Change",
//     "Mould Segment Problem",
//     "Mouth Jam",
//     "Movable Chute Out Limit Not Showing",
//     "Movement Block Due to Working On Crane Track above the EAF#1",
//     "N2 Pressure Low",
//     "Narrow Section Caster Running",
//     "Narrow Section Running",
//     "Narrow Section Running In CSP",
//     "Narrow Section So Tapping Ladle Delay",
//     "Negligency Of NFC Filling So Tapping Ladle Delay",
//     "Nerrow Section CSP And Billet and CSP-1 Mature",
//     "Nerrow Section Planned",
//     "New Cable Laying And Conction",
//     "New Ladle Planning",
//     "New Ladle Purging Fail & Ladle#32 Plate Change",
//     "New Ladle Purging Fail & Other Ladle Plate Change",
//     "New Shell Processing Delay",
//     "New Shell So Effective Delay",
//     "New Shell So Extra Time Taken",
//     "New Shell So Observation Done By RHI",
//     "New Shell So Process Delay",
//     "Nicco Coiler Jam",
//     "Nicco Coke Jam  Cleaning So Top Pouring",
//     "Nicco Coke Jam Cleaning",
//     "Nicco Coke Jam So Top Pouring",
//     "Nicco Coke Water Leakage",
//     "Nicco Jam So Cleaning",
//     "Niko Coke Jam",
//     "Nitrogen Pressure Drop",
//     "Nitrogen Pressure Low",
//     "Nitrogen Trail Basis",
//     "Nose Area Repair",
//     "Not Ready",
//     "Nozle Jam",
//     "Nozzle Change So Ladle Delay",
//     "Nozzle Cleaning",
//     "Nozzle Got Chocked",
//     "Nozzle Jam Cleaning",
//     "Nozzle Jam So Ladle Delay",
//     "Nozzle Patching",
//     "O2 Burner Change",
//     "O2 Hose Change",
//     "O2 Hose Leakage",
//     "O2 Lance Hose Leakage",
//     "O2 Preesure Low",
//     "O2 Pressure Drop",
//     "O2 Pressure Low",
//     "O2 Pressure Slow",
//     "O2 Pressure low",
//     "O2 Shroud & LPG All Hose Change",
//     "O2 pressure low",
//     "Oil Level Low",
//     "One Ladle Down & Another Ladle Plug Change",
//     "Only 13 ladle in Circulation",
//     "Only 2 Ladle In Circulation",
//     "Only 2 Ladle Running So Top Pouring Done",
//     "Only 2 Lance Running",
//     "Only 3 FC Running Due to Insufficient Power",
//     "Only 3 Loco Running So HM Delay",
//     "Only 3 Stand Running",
//     "Only 3 Strand Running",
//     "Only Crane#103 Pouring HM For All FC",
//     "Only Three Stand Running",
//     "Only Two Loco Running",
//     "Only Two Stand Running",
//     "Only-3 Stand Running So Ladle Backlog Delay",
//     "Only3 Loco Running So HM delay",
//     "Oppournity Based Slagpit Jam Cleaning By KSR Slagpit",
//     "Over Head Duct Welding Done",
//     "Over Size Flux",
//     "Over Size Flux So Chute Jam",
//     "Over Size Of Flux",
//     "Over Size Of Lime",
//     "Over Size Of Material",
//     "Oxygen & LPG G Hose Change",
//     "Oxygen Cojet#2 Burner Backfire",
//     "Oxygen Consumption High",
//     "Oxygen Flow Restricted Due To Poor Suction",
//     "Oxygen Hose & Cooling Hose Change",
//     "Oxygen Hose Change",
//     "Oxygen KT Hose Change",
//     "Oxygen KT Trip",
//     "Oxygen KT-2 Main Valve Not Opening",
//     "Oxygen Lance Change",
//     "Oxygen Line Leakage",
//     "Oxygen Not Starting",
//     "Oxygen Pressure Drop",
//     "Oxygen Valve Stand Problem So FC Hold",
//     "Oxygen pressure low",
//     "P.On Constent Not Obtained Due To Roof Cooling Alarm",
//     "PA System Not Working",
//     "PLC Not Working So Fc Stop Due to Water Got Entered Through Glass to PLC Panel",
//     "PLC Tripped Due to  Chillaer Plant AHU Not Working",
//     "PPC LRF Heat Not Planned",
//     "PPC Planning Special Grade",
//     "PPC-Billet_Heat_Not_Planned",
//     "PU Pipe Leakage",
//     "Packing Given in E-2 Clamp Due to Electrode Slip",
//     "Packing in Bumper Side",
//     "Panel -2 Welding",
//     "Panel Lekage",
//     "Panel#01 Leakage So Welding Done",
//     "Panel#03 Leakage So FC Inspection",
//     "Panel#03 Leakage So Welding",
//     "Panel#08 Locking Done",
//     "Panel#12 Patching",
//     "Panel#7 Temprature High",
//     "Panel-1 Gunning Done",
//     "Panel-1 Leakage Observed",
//     "Pannel No-12 Leakage",
//     "Pannel Welding Done",
//     "Pannel welding done",
//     "Pannel#05 Changed",
//     "Pannel#07 & 06 Temp High",
//     "Pannel#1 Cooling Hose Damage So Change",
//     "Pannel#12 Hose Change",
//     "Patching",
//     "Phase#1 Cooling Ring Damage So Cooling Ring Dismantled",
//     "Phase#1 DSL Problem",
//     "Phase#1 Fastening Hose Change",
//     "Phase#1 Spark",
//     "Phase#2 Arm Movement Prolem",
//     "Phase#2 DSL Stop",
//     "Phase#2 Declamping Hydraulic Hose Leakage",
//     "Phase#2 Electrode Broken",
//     "Phase#2 Electrode Broken Due to Jerking",
//     "Phase#2 Electrode Slip & Fall Down Inside FC",
//     "Phase#2 Pouring Limit Problem",
//     "Phase#2&3 Electrode Cooling Ring Flushing",
//     "Phase#3 Cooling Ring Cutting",
//     "Phase#3 Cooling Ring Hose Change & Angle Check",
//     "Phase#3 Electrode Cooling Ring Fallen So Remove",
//     "Phase#3 Fastening Cooling Alarm",
//     "Phase-1 Arm Cooling Hose Changed",
//     "Phase-1 Arm Cooling Hose Leakage",
//     "Phase-1 DSL Off",
//     "Phase-1 WCC-02 Changed",
//     "Phase-2 Declamping Problem",
//     "Phase-2 Mast Tightening",
//     "Phase-3 Copper Pad Spark So Change",
//     "Phase-3 High Limit Problem",
//     "Pinch Role Issue",
//     "Planned S/D So Ladle Delay",
//     "Planned Shutdown",
//     "Planning For Billet Heat",
//     "Planning for Grade change so processing delay",
//     "Plate Change So Ladle Delay",
//     "PlateForm Not Ready So Electrode Changing Delay",
//     "Plug Change",
//     "Plug Change So Ladle Delay",
//     "Plug Jam",
//     "Plug changed",
//     "Poor Qauality of Lime",
//     "Poor Quality Lime",
//     "Poor Quality Lime So Dephos.",
//     "Poor Quality Of  Lime",
//     "Poor Quality Of Coke",
//     "Poor Quality Of Flux",
//     "Poor Quality Of Lime",
//     "Poor Quality Of Lime Due To High Phos.Opening",
//     "Poor Quality Of Lime So Dephop.",
//     "Poor Quality Of Lime So Dephos. Problem",
//     "Poor Quality Poor",
//     "Poor Quality of Coke So Jam",
//     "Poor Quality of Lime",
//     "Poor Quality of Lime So Dephos. Problem",
//     "Poor Quality of Lme",
//     "Poor Suction",
//     "Poor quality Of Lime",
//     "Poor quality of lime",
//     "Poor suction",
//     "Pouring Pit-1 Empty So HM Delay",
//     "Power Fail So O2 Plant Trip",
//     "Power Failure",
//     "Power MD",
//     "Power Pack Poblem",
//     "Power Pack Problem",
//     "Power_MD",
//     "Pre Mature Delta Collapsed So Delta Change",
//     "Premature Shell Change",
//     "Pressure Switch Unhealthy",
//     "Previous Delta Colaps after 3 Heats So Delta Change",
//     "Problem In Mill",
//     "Problem In Mill Due To Slab Stuck in F-1 Exit Guide",
//     "Problem in CSP Mill Slab Stuck in B Zone",
//     "Processing Delay Due To Decarburization Problem",
//     "Profibus Communication Problem",
//     "Pump Trip & Zero Stroke Problem",
//     "Purging Fail",
//     "Purging Fail And One Ladle Puncture",
//     "Purging Fail In New Ladle",
//     "Purging Fail So Ladle Delay",
//     "Purging Fail So Tapping Ladle Delay",
//     "Purging Fail So Tapping Ladle delay",
//     "Purging Fail on Ladle#32 Plug Life-2",
//     "RHI Power Pack Not Working So Ladle Delay",
//     "RMHS Belt 37 & 39 Motor Trip",
//     "RMHS Belt Trip",
//     "RMHS Roof Out Problem Due to Rotating Chut Limit Problem",
//     "RTD Problem",
//     "Ramming Mass Completely Dismelted So Process Delay",
//     "Ramming Mass Stuck In  EBT",
//     "Refractory Inspection",
//     "Refractory Mass Eroded From Nose Area & Mass Stuck In EBT So Cleaning Done",
//     "Refractory Mass In EBT",
//     "Refractory Mass Stuck In EBT Hole So EBT Cleaning",
//     "Refractory Mass Stuck In EBT So EBT JAM",
//     "Refractory Mass Stuck in EBT So Lancing Done",
//     "Regulation Missing",
//     "Repair Mass Stuck in Tap Hole So Cleaning Done",
//     "Repaired",
//     "Report Delay Due to Capsule Not Available",
//     "Report Not Sent By QC",
//     "Ring Jam Due to Leakage",
//     "Roo Limit f High Consent Not Obtained",
//     "Roo Movement Problem",
//     "Roof  Welding, Roof Support Arm Welding & Tie Rod Bracket Welding",
//     "Roof & Circuit Flow Switch Problem",
//     "Roof & Elbow Cooling Below Hose Adjustment",
//     "Roof & Elbow Welding",
//     "Roof & Electrode Rise Movement Very Slow So Power On Delay",
//     "Roof & Header Elbow Welding",
//     "Roof Alignment Problem",
//     "Roof Back & In Problem",
//     "Roof Back Consent Missing",
//     "Roof Back Consent Not Active",
//     "Roof Back Limit  Issue",
//     "Roof Back Limit Missing",
//     "Roof Back Limit Not Coming",
//     "Roof Back Limit Not Show",
//     "Roof Back Limit Problem",
//     "Roof Back Position Not Coming",
//     "Roof Back Problem",
//     "Roof Balance By Providing 50mm Plate Packing In Tie Rod",
//     "Roof Broken During Lifting",
//     "Roof Change",
//     "Roof Change & Tie Rod Welding Done",
//     "Roof Cooling  Outlet Hose Changed",
//     "Roof Cooling Alarm",
//     "Roof Cooling Header Leakage Welding",
//     "Roof Cooling Hose Area Protection Sheet Provided",
//     "Roof Cooling Hose Change",
//     "Roof Cooling Hose Covering",
//     "Roof Cooling Hose Damage",
//     "Roof Cooling Hose Safety Cover Fixing",
//     "Roof Cooling Hose Tightten",
//     "Roof Cooling Hose and Shell Cooling Changed",
//     "Roof Cooling Inlet Hose Change & C Pannel Welding",
//     "Roof Cooling Outlet Hose Change",
//     "Roof Cooling Outlet Hose Changed Due To Leakage",
//     "Roof Cooling Outlet Hose Leakage So Back Limit Not Sensing",
//     "Roof Cylinder Shaft Broken",
//     "Roof Cylinder Working Slow",
//     "Roof Down Problem",
//     "Roof Elbow Inlet Below Change",
//     "Roof Elbow Leakage Welding",
//     "Roof Elbow Ring Welding",
//     "Roof Elbow Welding",
//     "Roof Elbow Welding Done",
//     "Roof Head Leakage So Launder Jam",
//     "Roof Header & Delta Ring Leakage",
//     "Roof Header Leakage",
//     "Roof Header Leakage So Launder Jam",
//     "Roof Header Leakage Welding",
//     "Roof Header Water Leakage",
//     "Roof Header Welding",
//     "Roof Hi Slow",
//     "Roof High & Bumper Unlock Problem",
//     "Roof High & Out Problem",
//     "Roof High Lifting Slow",
//     "Roof High Limit Problem",
//     "Roof High Problem",
//     "Roof High Problem & Roof in out Problem",
//     "Roof High Slow",
//     "Roof High Very Slow",
//     "Roof High and Out Very Slow",
//     "Roof Hose Leakage So Track Getting Jam So Roof  Back Limit Problem",
//     "Roof In & Out Very Speed So Roof Swing Cylinder Piston Broken",
//     "Roof In Breaking Break Problem",
//     "Roof In Out Problem",
//     "Roof In Out Problem Due To Top Shell Jam",
//     "Roof In Problem",
//     "Roof Inlet & Outlet Hose Change",
//     "Roof Inlet Cooling Hose Change",
//     "Roof Inlet Hose Change",
//     "Roof Inout Problem",
//     "Roof Jam",
//     "Roof Jam Cleanaing",
//     "Roof Jam Cleaning",
//     "Roof Jam Cleaning Done",
//     "Roof Jam Cleaning Due to Cold Furnace",
//     "Roof Jam Cleaning Due to Double Ladle HM Running",
//     "Roof Jam Collapse So FC Inspection",
//     "Roof Jam Cutting",
//     "Roof Jam Due To Elbow Leakage",
//     "Roof Jam Due to Elbow Leakage",
//     "Roof Jam Fall on Track So Power On Delay",
//     "Roof Jam From Previous Shift",
//     "Roof Lancing Jam Cutting",
//     "Roof Leakage",
//     "Roof Leakage So Welding",
//     "Roof Leakage So Welding Done",
//     "Roof Leakage Welding",
//     "Roof Lifting Bearing Damaged",
//     "Roof Lifting Bracket Welding Done",
//     "Roof Lifting Problem",
//     "Roof Lifting Problem So Roof In Out Problem",
//     "Roof Lifting Slow",
//     "Roof Lifting Very Slow",
//     "Roof Limit Back Problem",
//     "Roof Limit Problem",
//     "Roof Low & Zero Stock Problem",
//     "Roof Low Limit Issue",
//     "Roof Low Limit Not Sencing",
//     "Roof Low Limit Problem",
//     "Roof Low Not Working",
//     "Roof Low Problem",
//     "Roof Low Signal & Zero Stroke Limit Problem",
//     "Roof Movement Problem",
//     "Roof Movement Slow",
//     "Roof Movemont Problem",
//     "Roof Not Getting Down",
//     "Roof Out Limit Problem",
//     "Roof Out Problem",
//     "Roof Out Problem & Bumper Alignment",
//     "Roof Out Problem & Elbow Leakage",
//     "Roof Out Problem Due To Heavy Water Leakage",
//     "Roof Out Problem Due to Elbow Water Leakage",
//     "Roof Out Problem Elbow Leakage",
//     "Roof Outlet Hose Leakage Arresting",
//     "Roof Panel Adjustement & Roof Cooling Hose Change",
//     "Roof Pannel Jam Cleaning",
//     "Roof Pin Adjusted",
//     "Roof Pin Adjustment",
//     "Roof Pin Problem",
//     "Roof Raise Problem",
//     "Roof Raise Very Slow",
//     "Roof Raising Problem",
//     "Roof Ring Jam Cleaning",
//     "Roof Ring Jam Cutting",
//     "Roof Ring Jam Cutting Due to 2 Ladle HM Running",
//     "Roof Ring jam Claning",
//     "Roof Rise Problem",
//     "Roof Rise Slow",
//     "Roof Rising Problem",
//     "Roof Rising Problem Due To Roof In Out Problem So Elbow Leakage",
//     "Roof Rising Slow",
//     "Roof Sheeting Problem",
//     "Roof Stuck In Elbow",
//     "Roof Support Arm & Elbow Heavy Leakage Welding Done",
//     "Roof Support Arm Railing Welding And KT-2 Lance Change",
//     "Roof Support Arm Tie Rod Hole Welding",
//     "Roof Support Arm Tierod Washer Slip",
//     "Roof Support Arm Welding",
//     "Roof Support Arm Welding Done",
//     "Roof Support Arm cooling Hose Change",
//     "Roof Supporting Arm Hose Change",
//     "Roof Supporting Arm Leakage",
//     "Roof Swing Cylinder Eye Pin Broken So Welding Done",
//     "Roof Swing Cylinder Work Done",
//     "Roof Tie Rod Pin Adjustment",
//     "Roof Tie Rod Pin Fixing",
//     "Roof Tie Rod Pin Out So Power On Delay",
//     "Roof Tie Rod Removing",
//     "Roof Tie Rod out So Power On Delay",
//     "Roof Tie rod Bracket Welding",
//     "Roof Top Jam Cleaning",
//     "Roof Track Cleaning",
//     "Roof Track Jam",
//     "Roof Track Jam Cleaning",
//     "Roof Track Stopper Welding Done",
//     "Roof Up Problem",
//     "Roof Water Cooling Hose Cover Plate Fail",
//     "Roof Water Flow Low",
//     "Roof Welding",
//     "Roof Welding & Effective Delay",
//     "Roof Welding & Rotary feeding chute",
//     "Roof Welding Done",
//     "Roof Zero Stroke Not Sense",
//     "Roof Zero Stroke Problem",
//     "Roof and Elbow Leakage",
//     "Roof high pressure",
//     "Roof high slow",
//     "Roof in Problem",
//     "Roof in Problem & Back Limit Problem",
//     "Roof in Problem & Roof Unbalancing",
//     "Roof in Problem & Roof Unbalancing  So Power On Delay",
//     "Roof in out problem",
//     "Roof in out problem So Shell top jam So Lancing Done",
//     "Roof jan Cutting Due to leakage",
//     "Roof out Problem",
//     "Rotating Chute Motor Burn So FC Hold",
//     "Rotating Chute Welding",
//     "Rotating chute Movement Problem",
//     "Rotrate Hydralic Leakage Problem",
//     "SEW Discontinue Due to Heay Lancing",
//     "SMPS Short So Communication Fail",
//     "SVC Problem",
//     "SVC Trip",
//     "Samlpe Report Delay",
//     "Sample Capsule Broken",
//     "Sample Conveyar Not OK",
//     "Sample Conveyer Problem",
//     "Sample Conveyor Belt Not Working",
//     "Sample Conveyor N/A So Lab Report Delay",
//     "Sample Conveyor N/A So Manual Sending",
//     "Sample Conveyor N/W",
//     "Sample Conveyor Not Ok",
//     "Sample Conveyor Not Ready",
//     "Sample Conveyor Not Running",
//     "Sample Conveyor Not Working",
//     "Sample Conveyor Problem",
//     "Sample Missing Waiting for Another Report",
//     "Sample Report Delay",
//     "Sample Report Missing",
//     "Sample Send By EAF-3 So Report Delay",
//     "Saoking Done",
//     "Scrap Bucket Charge Wire Damage",
//     "Scrap Charging Rope Broken During Charging",
//     "Scrap Remove",
//     "Scrap Remove From Upper Shell",
//     "Scrap Remove from Top Shell",
//     "Secondary Side Phase#2 Spark So FC Hold",
//     "Secondary Side WCC Cable MS Pipe Line Air Flushing Done",
//     "Section Change So Ladle Delay",
//     "Section Change So Tapping Ladle Delay",
//     "Section Changed",
//     "Segment#2 Position Out So Caster#2 Discontinued",
//     "Shell Change",
//     "Shell Change & Delta Change",
//     "Shell Change Due to Line-A Zone#6 Swivel Problem & Bridge Collapse",
//     "Shell Change Work Process",
//     "Shell Change Work Progress",
//     "Shell Circuit Cooling Outlet Flow Low",
//     "Shell Cooling Alarm",
//     "Shell Cooling Alarm So Breaker Not Ready",
//     "Shell Cooling Constent Not Healthy",
//     "Shell Cooling Hose Change",
//     "Shell Header Welding",
//     "Shell Inspection",
//     "Shell Panel-1& Slag Door Welding",
//     "Shell Pannel Cooling Hose Leakage",
//     "Shell Pannel Header Water Leakage So Welding",
//     "Shell Pannel#4 Water Leakage",
//     "Shell Ring Jam Due To Roof Out Problem",
//     "Shell Ring Jam Due to Suction Very Poor",
//     "Shell Roof Jam",
//     "Shell Shifting Ongoing So Crane N/A",
//     "Shell Top & Jam Cleaning",
//     "Shell Top Cleaning",
//     "Shell Top Jam",
//     "Shell Top Jam Cleaning",
//     "Shell Top Jam Cleaning Due To Blowing",
//     "Shell Vertical Position Problem",
//     "Shell change progress",
//     "Shell changed",
//     "Shell_Change",
//     "Shelll Change",
//     "Shortage Of Ladle",
//     "Shortage of Ladle So FC Hold and Welding Done",
//     "Shourding Nitrogen Replaced By LPG",
//     "Single CSP Running",
//     "Single Crane Electrode Change",
//     "Single Crane In Operation So Tapping Ladle delay",
//     "Single Crane Pouring for FC-3 With Weighhting",
//     "Single Crane So Power on Delay",
//     "Single Crane in Operation",
//     "Single Hot Metal Track So HM Delay",
//     "Single ID Fan Running",
//     "Single Line Torpedo Placement So FC Hold For HM",
//     "Single Motor Running",
//     "Single Tundish Car",
//     "Skull Found above the EBT So Lancing Done",
//     "Skull Not Melt So Lancing Done",
//     "Slab Struct in Line",
//     "Slab Struct in Line As Wivel",
//     "Slab Stuck In Line- A Swivel",
//     "Slab Stuck In Shear",
//     "Slab Stuck in Turnel Furnace",
//     "Slag Door Cooling Hose Wrapping",
//     "Slag Door Electrode Change & Linning Work",
//     "Slag Door Hose Change",
//     "Slag Door Leakage",
//     "Slag Door Leakage Arrested",
//     "Slag Door Locking",
//     "Slag Door Not Running",
//     "Slag Door Not Working",
//     "Slag Door Water Leakage",
//     "Slag Found In Nozzle",
//     "Slag Found In Nozzle After Ladle Ready",
//     "Slag Found In Plug So Ladle Delay",
//     "Slag Leakage from joint near cojet#3 panel So Gunning Done",
//     "Slag Splached Out From FC During Pouring So Roof Track Jam",
//     "Slag Through EBT Due to Slope Down",
//     "SlagDoor Fixing Work Done",
//     "Slagdoor Cleaning",
//     "Slagdoor Got Stuck In Lower Position",
//     "Slagdoor Lifting Done",
//     "Slidegate Running in Ladle at CSP So CSP Stop So Power On Delay",
//     "Slope Down So EBT Filling Delay",
//     "Slope Down So Lancing Done",
//     "Small CT B/D",
//     "Small Torpedo Placed So HM Delay",
//     "Soaking Done",
//     "Soaking Donne",
//     "Soaking done",
//     "Spark Injection",
//     "Sparking Observed in E3 Holder",
//     "Special Grade Running So Both CSP Speed Slow",
//     "Spectro BreakDown in Phase-1",
//     "Spectro Breakdown",
//     "Spectro Not Working",
//     "Spectro-1 B/D",
//     "Spectro_breakdown",
//     "Stair Not Available For Electrode Change",
//     "Stair Not Available For Job",
//     "Stair Not Ready",
//     "Stair Plateform Welding",
//     "Stand No-2 Gear Box Changed",
//     "Stand No-4 B/D So Ladle Delay",
//     "Stand#3 Not Ready",
//     "Steel ladle delay MS pipe damaged",
//     "Stopper Rise Problem",
//     "Stopper Rise in Due to caster#1 Abort",
//     "Striker Welding Done",
//     "Structure Grade Running So Both CSP Slow Speed",
//     "Structure Grade Running So Caster Slow",
//     "Structure Grade Running So FC Hold for Tapping Ladle Delay",
//     "Structure Grade So Tapping Ladle Delay",
//     "Stuctiure Grade Running So Tapping Ladle Delay",
//     "Suction Not Proper",
//     "Suction Not Working",
//     "Suction Poor",
//     "Suction Pressure Drop",
//     "Suction Problem",
//     "Suction Problem (Drive Fault)",
//     "Suction Very Poor",
//     "Suction Very Poor Due To O2 Blowing Restricted",
//     "Suction Very Poor Due to Fume Communiction Fail",
//     "Suction Very Poor So Delta Jam Cleaning",
//     "Suction Very Poor So O2 Blowing Restricted",
//     "Suction VeryPoor",
//     "Super Structure Lifting Cylinder Bolt Tight",
//     "Swivel Drive Fault So Mill Stop",
//     "TBT Lock Unlock Problem",
//     "TOBC Belt Broken",
//     "TOCB Belt Broken So Heat Not Taken",
//     "TRAFO Pump Trip",
//     "Taken Extra Input Due To Zero Hot Heel",
//     "Taping Ladle Delay",
//     "Taping Ladle Not Ready",
//     "Tapping  Ladle Delay",
//     "Tapping  Ladle Delay Due to Crane Not Running Properly By Operator",
//     "Tapping Addition Not Discharge Due to Hopper Jam",
//     "Tapping Addition Not Opening Due to EBT Filling Delay",
//     "Tapping Car B/D So Tapping Ladle Delay",
//     "Tapping Hold Due to Jam Ladle",
//     "Tapping Lade Delay",
//     "Tapping Lade Delay Due To Lip Jam Cleaning",
//     "Tapping Ladle  Delay",
//     "Tapping Ladle Clearance Not Given So FC Hold for power  On",
//     "Tapping Ladle Delay",
//     "Tapping Ladle Delay Due To LRFTrolly B/D From Electrical",
//     "Tapping Ladle Delay Due To Ladle Lip Jam",
//     "Tapping Ladle Delay Due To Plug Change",
//     "Tapping Ladle Delay Due to 13 Ladle in Circulation",
//     "Tapping Ladle Delay Due to LRF Side Logistic Issue",
//     "Tapping Ladle Delay Due to LRF#3 Under Maintenance",
//     "Tapping Ladle Delay Due to Ladle Jam",
//     "Tapping Ladle Delay Due to Ladle Lip Jam Cleaning",
//     "Tapping Ladle Delay Due to Ladle Patching",
//     "Tapping Ladle Delay Due to Ladle Properly Not Heating",
//     "Tapping Ladle Delay Due to Lip Jam",
//     "Tapping Ladle Delay Due to Lip Jam Removed",
//     "Tapping Ladle Delay Due to Lip Jam and Plug Change",
//     "Tapping Ladle Delay Due to Logistic Misplaned",
//     "Tapping Ladle Delay Due to Miss Planning",
//     "Tapping Ladle Delay Due to Nozzle Change",
//     "Tapping Ladle Delay Due to Plate  Change",
//     "Tapping Ladle Delay Due to Plate Change",
//     "Tapping Ladle Delay Due to Plate Change and Lip Jam",
//     "Tapping Ladle Delay Due to Plug Change",
//     "Tapping Ladle Delay Due to Slag Liquid in Nozzle",
//     "Tapping Ladle Delay Due to Tundish Temp Low",
//     "Tapping Ladle Due to Inner Jam Cleaning",
//     "Tapping Ladle Due to Pluge Change",
//     "Tapping Ladle Jam",
//     "Tapping Ladle Jam Remove",
//     "Tapping Ladle N/A",
//     "Tapping Ladle Not Available",
//     "Tapping Ladle Not Opened",
//     "Tapping Ladle Not Ready",
//     "Tapping Ladle Patching",
//     "Tapping Ladle Sgortage",
//     "Tapping Ladle Shortage",
//     "Tapping Ladle Shortage & Plug Change",
//     "Tapping Ladle delay",
//     "Tapping Ladle delay Due to EAF-4 Door Puncher Ladle Handling Delay",
//     "Tapping Ladle delay Due to Lip Jam",
//     "Tapping Ladle delay Due to Lip Jam Cleaning",
//     "Tapping Ladle delay Due to Plug Change",
//     "Tapping Pit Not Cleaning By KSR",
//     "Tapping Track Jam",
//     "Tapping Track Jam Due To Boiling",
//     "Tapping Trolly Centering Problem",
//     "Tapping Trolly Emergency On",
//     "Tapping Trolly Not Working",
//     "Tapping Trolly Trip Due To Track Alignment Problem",
//     "Tapping ladle Delay",
//     "Tapping ladle Delay Due to Lip Jam",
//     "Tapping ladle LTC gear box Problem",
//     "Tapping ladle delay",
//     "Tapping ladle delay  due to  cobble in Mill",
//     "Tapping ladle delay Due to Lip Jam",
//     "Tapping ladle delay Due to Plug Change",
//     "Tapping ladle delay due to less laddle circuloation.",
//     "Tappling Ladle Delay",
//     "Tarpedo Movement Problem",
//     "Tarpido Late Display",
//     "Tarpido PlaceMent Delay",
//     "Tarpido Placement Delay",
//     "Temperature & Celox Lance Not Working",
//     "Temperature Celox Lance not Working",
//     "Temperature Low So Top Pouring",
//     "Temprature Lance N/W",
//     "Temprature Low of HM",
//     "Terpedo Conntector Plug Not Working",
//     "Terpedo Movement Problem",
//     "Terpedo placement delay",
//     "Tie Rod Change",
//     "Tie Rod Fork Pin Fixing",
//     "Tie Rod Housing Leakage Welding",
//     "Tie Rod Leakage So Water Diverted",
//     "Tie Rod Leakage So Welding Done",
//     "Tie Rod Packing Done",
//     "Tie Rod Pin Adjusted",
//     "Tie Rod Pin Adjustment",
//     "Tie Rod Pin Change",
//     "Tie Rod Pin Fixing",
//     "Tie Rod Pin Out",
//     "Tilter Cylender Leakage So Top Pouring Done",
//     "Tilter Cylinder Area CleaningSo Top Pouring",
//     "Tilter Cylinder Leakage",
//     "Tilter Cylinder Of Leakage So Top Pouring",
//     "Tilter Hydrolic Leakage So Top Pouring",
//     "Tilter Lifting Problem",
//     "Tilter Lifting Problem So Top Pouring",
//     "Tilter Movement Problem",
//     "Tilter Movement Slow",
//     "Tilter Movement Very Slow",
//     "Tilter Not Ready",
//     "Tilter Not Tilting",
//     "Tilter Not Working",
//     "Tilter Not Working So Top Pouring",
//     "Tilter Pin Dislocated So Top Pouring",
//     "Tilter Pin Displaced",
//     "Tilter Pin Displaced So Top Pouring Done",
//     "Tilter Raise Issue",
//     "Tilter Raise Very Slow",
//     "Tilter Raiser Problem",
//     "Tilter Raising Issue So Top Pouring",
//     "Tilter Rising Problem",
//     "Tilter Slow Lifting",
//     "Tilter Stop So HM Top Pouring",
//     "Tilter Trip",
//     "Tilter Very Slow",
//     "Tilter Welding By Mechanical",
//     "Tilting Back Problem",
//     "Tilting Main Function So Hold",
//     "Tilting Problem",
//     "Top Hole Cleaning",
//     "Top Pouriing",
//     "Top Pouring",
//     "Top Pouring Done",
//     "Top Pouring Done Due to Ladle Jam",
//     "Top Pouring Done Due to Tilter Cylender Leakage",
//     "Top Pouring Due to Ladle Mouth Jam",
//     "Top Pouring Due to Ladle No-7 Cold",
//     "Top Pouring Due to Launder Poor",
//     "Top Pouring Due to Launder not Available",
//     "Top Pouring due to hydraulic leakage",
//     "Top Shell  Jam Cleaning",
//     "Top Shell Jam So Cleaning Done",
//     "Top Shell Jam So Lancing",
//     "Top Shell Metalic Jam Cleaning",
//     "Top Shell Ring Jam",
//     "Top pouring Done",
//     "Top pouring done",
//     "Torpedo Derail So HM Delay",
//     "Torpedo Late Arrive",
//     "Torpedo Movement Problem",
//     "Torpedo No-4 Jam So HM Delay",
//     "Torpedo No-5 Tilting Problem",
//     "Torpedo Placement Delay",
//     "Torpedo Placement Problem",
//     "Torpedo Reverse Fail SO Track-2 Jam SO HM Delay",
//     "Torpedo Tilting Break Problem",
//     "Torpedo Tilting Problem",
//     "Torpedo Tilting Problem In Pouring Pit",
//     "Torpedo Track Jam By KSR Agency",
//     "Torpedo-12 Backside Tilting Metal Spilage On Track Area",
//     "Transformer Buchhozl Alarm",
//     "Transformer Cooling Pump Trip",
//     "Transformer HRR Pump Trip",
//     "Transformer Isolation Delay",
//     "Transformer Isolator Change",
//     "Transformer Maintenance Work",
//     "Transformer Problem",
//     "Trip Due to Low Level",
//     "Trolley No-3 B/D",
//     "Tundish Heating Problem",
//     "Tundish Temprature Low So CSP-1 Abort",
//     "Tunnel F/C Problem",
//     "Tunnel FC All Drive Trip",
//     "Turbine Generator Trip",
//     "Turret Rotation Problem",
//     "Two Stand Running So Ladle delay",
//     "Under Maintenance To Small CT Problem",
//     "Under Section Change",
//     "Unlock Issue",
//     "Unplan Ladle Down",
//     "Unplanned Shell Change",
//     "Unplanned plug changed so tapping ladle delay",
//     "Unspecified",
//     "Unwanted Material Coming Into Ladle So Ladle Change",
//     "Unwanted Material in Nozzle So Ladle Delay",
//     "Unwanter Material Going into Plug So Ladle Delay",
//     "Upeer Shell Clean",
//     "Upper Shell Jam Due to Elbow Leakage",
//     "VCB Problem Faced",
//     "VCB Trip",
//     "VD Not Running Due To MMD Problem",
//     "VD Not Working",
//     "Vertical Issue",
//     "Vertical Limit Not Sence Due To Angle Problem",
//     "Vertical Problem Due To Inclinometer So Roof In & Out Problem",
//     "Very Poor Suction",
//     "Visibility Poor Due to Dust Cleaning",
//     "WCC Cable Change",
//     "WCC Cable Remove",
//     "WCC Cooling Hose Change",
//     "WCC Water Cooled Cable Jam",
//     "Waiing for HM",
//     "Wairing For HM",
//     "Wait For HM",
//     "Wait For HM So EBT Repaired",
//     "Waiting  For HM",
//     "Waiting Fom HM",
//     "Waiting For HM",
//     "Waiting For HM Due To Torpedo Placing Delay",
//     "Waiting For HM Due to Torpedo Placement Delay",
//     "Waiting For HM Due to Way Bridge Calibration",
//     "Waiting From HM",
//     "Waiting for 2nd Ladle",
//     "Waiting for HM",
//     "Waiting for HM Due To Tarpido Loco  Replacement Delay",
//     "Waiting for HM Due to BF#2 S/D",
//     "Waiting for Hm",
//     "Waiting for Hotmetal",
//     "Walkway Trolly Movement Problem",
//     "Water Accumilated in Bumper Inclinometer Area Angle Sence Problem",
//     "Water Accumulated In Cast House So Problem",
//     "Water Leakage in Delta So Delta Non Cooled Done",
//     "Water Shipage So Roof In Out Problem",
//     "Way Bridge Calibration So HM Delay",
//     "Welding Done",
//     "Wet Charged So Blasting Occurred",
//     "Y Phase Secondary insulation Pad  Spark",
//     "Y Phase WCC Water Flow Minimum",
//     "Zero Stroke Limit Issue",
//     "Zero Stroke Limit Problem",
//     "Zero Stroke Limit Sensing Continuously Delay in Roof Out",
//     "Zero Stroke Plate Broken",
//     "Zero Stroke Problem",
//     "clamp access gate open",
//     "electrode Adjustment",
//     "shell and delta changed",
//     "shell change work progress",
//     "shell changed",
//     "suction Problem",
//   ],
//   mgmtHeads: [
//     "Capsule_not_available",
//     "Caster1-Normal_Sequence_break",
//     "Caster2-Normal_Sequence_break",
//     "Charging_Delay",
//     "Crane_Engaged",
//     "EAF-Sample report delay",
//     "EAF_Logistics",
//     "HM_LadleMouthJam",
//     "HM_PouringDelay",
//     "LRF Operation",
//     "PPC-Billet_Heat_Not_Planned",
//     "PPC-CSP_Backlog_Due_To_Narrow_Section",
//     "PPC-LRF_Heat_Not_Planned",
//     "Slagdoor_Cleaning",
//     "Slagdoor_Lancing",
//     "Slagpit_Cleaning",
//     "Steel_ladle_delay",
//     "Top_Pouring",
//   ],
//   totals: { all: 431798, mgmt: 28204 },
//   rows: [
//     [0, 0, 1, 19, 481, 0, 17],
//     [0, 0, 3, 86, 994, 0, 21],
//     [0, 1, 0, 133, 123, 0, 51],
//     [0, 1, 0, 133, 125, 0, 62],
//     [0, 1, 1, 13, 196, 0, 7],
//     [0, 1, 1, 13, 381, 0, 117],
//     [0, 1, 1, 13, 382, 0, 37],
//     [0, 1, 1, 13, 406, 0, 75],
//     [0, 1, 1, 14, 190, 0, 57],
//     [0, 1, 1, 15, 400, 0, 21],
//     [0, 1, 1, 16, 396, 1, 20],
//     [0, 1, 1, 19, 481, 0, 73],
//     [0, 1, 1, 22, 451, 1, 15],
//     [0, 1, 1, 22, 452, 1, 76],
//     [0, 1, 1, 24, 468, 0, 9],
//     [0, 1, 3, 8, 148, 0, 29],
//     [0, 1, 3, 34, 800, 0, 101],
//     [0, 1, 3, 34, 808, 0, 85],
//     [0, 1, 3, 35, 812, 0, 22],
//     [0, 1, 3, 36, 744, 0, 10],
//     [0, 1, 3, 36, 823, 0, 168],
//     [0, 1, 3, 36, 825, 0, 75],
//     [0, 1, 3, 36, 832, 0, 3],
//     [0, 1, 3, 36, 836, 0, 47],
//     [0, 1, 3, 36, 850, 0, 38],
//     [0, 1, 3, 36, 2699, 0, 13],
//     [0, 1, 3, 36, 2702, 0, 31],
//     [0, 1, 3, 36, 2974, 0, 9],
//     [0, 1, 3, 37, 823, 0, 27],
//     [0, 1, 3, 37, 851, 0, 3],
//     [0, 1, 3, 37, 853, 0, 126],
//     [0, 1, 3, 37, 863, 0, 12],
//     [0, 1, 3, 37, 889, 0, 13],
//     [0, 1, 3, 37, 2190, 0, 30],
//     [0, 1, 3, 41, 949, 0, 105],
//     [0, 1, 3, 42, 960, 0, 6],
//     [0, 1, 3, 42, 961, 0, 81],
//     [0, 1, 3, 43, 965, 0, 19],
//     [0, 1, 3, 86, 994, 0, 12],
//     [0, 1, 3, 86, 1095, 0, 32],
//     [0, 1, 3, 115, 1513, 0, 227],
//     [0, 1, 4, 59, 1091, 0, 5],
//     [0, 1, 4, 67, 516, 0, 5],
//     [0, 1, 4, 67, 2060, 0, 5],
//     [0, 1, 4, 67, 2858, 0, 10],
//     [0, 1, 4, 69, 649, 0, 5],
//     [0, 1, 4, 73, 251, 0, 4],
//     [0, 1, 4, 83, 2939, 0, 4],
//     [0, 1, 5, 3, 72, 0, 6],
//     [0, 1, 5, 4, 79, 0, 17],
//     [0, 1, 5, 6, 2864, 0, 10],
//     [0, 1, 5, 7, 2985, 0, 279],
//     [0, 1, 5, 7, 2990, 0, 10],
//     [0, 1, 5, 7, 2991, 0, 40],
//     [0, 1, 5, 45, 990, 0, 7],
//     [0, 1, 5, 126, 1408, 0, 23],
//     [0, 1, 5, 128, 1042, 0, 9],
//     [0, 1, 5, 128, 1045, 0, 12],
//     [0, 1, 5, 128, 2395, 0, 77],
//     [0, 1, 5, 128, 2397, 0, 8],
//     [0, 1, 5, 128, 2401, 0, 37],
//     [0, 1, 5, 131, 1825, 0, 7],
//     [0, 1, 5, 134, 2283, 0, 5],
//     [0, 1, 5, 137, 2798, 1, 22],
//     [0, 1, 5, 138, 404, 1, 75],
//     [0, 1, 5, 138, 1632, 1, 8],
//     [0, 1, 5, 142, 1703, 0, 62],
//     [0, 1, 6, 31, 615, 0, 7],
//     [0, 1, 6, 98, 1488, 0, 11],
//     [0, 1, 6, 101, 654, 0, 30],
//     [0, 1, 6, 108, 274, 0, 10],
//     [0, 1, 6, 114, 446, 0, 9],
//     [0, 1, 6, 114, 447, 0, 13],
//     [0, 1, 6, 116, 270, 0, 6],
//     [0, 1, 6, 116, 1614, 0, 5],
//     [0, 1, 6, 116, 2360, 0, 10],
//     [0, 1, 6, 125, 2104, 0, 30],
//     [0, 1, 6, 129, 2166, 0, 62],
//     [0, 1, 6, 141, 2996, 0, 10],
//     [0, 1, 6, 155, 2678, 0, 21],
//     [0, 1, 6, 167, 660, 0, 13],
//     [0, 1, 6, 167, 2455, 0, 200],
//     [0, 1, 6, 167, 2560, 0, 42],
//     [0, 1, 8, 28, 533, 0, 22],
//     [0, 1, 8, 87, 211, 1, 5],
//     [0, 1, 8, 87, 222, 1, 5],
//     [0, 1, 8, 87, 236, 1, 3],
//     [0, 1, 8, 87, 237, 1, 10],
//     [0, 1, 8, 87, 693, 1, 8],
//     [0, 1, 8, 93, 1169, 0, 6],
//     [0, 1, 8, 100, 1338, 0, 357],
//     [0, 1, 8, 100, 1345, 0, 38],
//     [0, 1, 8, 100, 1380, 0, 5],
//     [0, 1, 8, 103, 1326, 0, 15],
//     [0, 1, 8, 103, 1327, 0, 55],
//     [0, 1, 8, 117, 318, 1, 17],
//     [0, 1, 8, 117, 715, 1, 16],
//     [0, 1, 8, 117, 735, 1, 11],
//     [0, 1, 8, 117, 2162, 1, 10],
//     [0, 1, 8, 117, 2803, 1, 17],
//     [0, 1, 8, 154, 107, 0, 16],
//     [0, 1, 8, 164, 247, 1, 18],
//     [0, 1, 8, 164, 1584, 1, 14],
//     [0, 1, 8, 164, 1976, 1, 19],
//     [0, 1, 8, 164, 2909, 1, 18],
//     [0, 1, 8, 164, 2910, 1, 23],
//     [0, 1, 9, 132, 2230, 0, 959],
//     [0, 1, 9, 156, 2665, 0, 554],
//     [0, 1, 9, 160, 2740, 0, 96],
//     [0, 1, 10, 77, 2650, 1, 6],
//     [0, 1, 11, 96, 1176, 0, 55],
//     [0, 1, 11, 96, 1205, 0, 33],
//     [0, 1, 11, 96, 1235, 0, 15],
//     [0, 1, 11, 96, 1240, 0, 114],
//     [0, 1, 11, 105, 1455, 0, 111],
//     [0, 1, 11, 105, 1457, 0, 11],
//     [0, 1, 11, 105, 1463, 0, 16],
//     [0, 1, 11, 105, 2740, 0, 30],
//     [0, 1, 11, 109, 1508, 0, 357],
//     [0, 1, 11, 162, 1922, 1, 5],
//     [0, 1, 11, 162, 1931, 1, 49],
//     [0, 1, 11, 162, 1934, 1, 10],
//     [0, 1, 11, 162, 1935, 1, 10],
//     [0, 1, 11, 162, 1941, 1, 26],
//     [0, 1, 11, 162, 1955, 1, 12],
//     [0, 1, 11, 162, 1960, 1, 35],
//     [0, 1, 11, 162, 1969, 1, 39],
//     [0, 1, 11, 162, 1985, 1, 9],
//     [0, 1, 11, 162, 2008, 1, 6],
//     [0, 1, 11, 162, 2009, 1, 18],
//     [0, 1, 11, 162, 2042, 1, 9],
//     [0, 1, 11, 162, 2412, 1, 4],
//     [0, 1, 11, 162, 2428, 1, 28],
//     [0, 1, 11, 162, 2632, 1, 3],
//     [0, 1, 11, 162, 2787, 1, 19],
//     [0, 1, 11, 162, 2798, 1, 69],
//     [0, 1, 11, 162, 2809, 1, 8],
//     [0, 1, 11, 162, 2828, 1, 4],
//     [0, 1, 11, 162, 2846, 1, 21],
//     [0, 2, 0, 133, 123, 0, 40],
//     [0, 2, 0, 133, 124, 0, 39],
//     [0, 2, 0, 133, 1412, 0, 75],
//     [0, 2, 0, 133, 2297, 0, 25],
//     [0, 2, 0, 133, 2299, 0, 33],
//     [0, 2, 1, 13, 196, 0, 90],
//     [0, 2, 1, 13, 373, 0, 8],
//     [0, 2, 1, 13, 381, 0, 96],
//     [0, 2, 1, 13, 398, 0, 26],
//     [0, 2, 1, 13, 406, 0, 67],
//     [0, 2, 1, 14, 190, 0, 89],
//     [0, 2, 1, 14, 386, 0, 28],
//     [0, 2, 1, 15, 400, 0, 20],
//     [0, 2, 1, 16, 396, 1, 7],
//     [0, 2, 1, 19, 481, 0, 35],
//     [0, 2, 1, 20, 440, 0, 84],
//     [0, 2, 1, 22, 451, 1, 50],
//     [0, 2, 3, 33, 771, 0, 4],
//     [0, 2, 3, 33, 795, 0, 5],
//     [0, 2, 3, 33, 853, 0, 11],
//     [0, 2, 3, 34, 19, 0, 8],
//     [0, 2, 3, 34, 741, 0, 8],
//     [0, 2, 3, 34, 772, 0, 10],
//     [0, 2, 3, 34, 800, 0, 249],
//     [0, 2, 3, 34, 802, 0, 14],
//     [0, 2, 3, 34, 808, 0, 478],
//     [0, 2, 3, 35, 812, 0, 11],
//     [0, 2, 3, 36, 792, 0, 25],
//     [0, 2, 3, 36, 823, 0, 265],
//     [0, 2, 3, 36, 825, 0, 101],
//     [0, 2, 3, 36, 834, 0, 14],
//     [0, 2, 3, 36, 842, 0, 12],
//     [0, 2, 3, 36, 848, 0, 72],
//     [0, 2, 3, 36, 1629, 0, 15],
//     [0, 2, 3, 37, 778, 0, 17],
//     [0, 2, 3, 37, 823, 0, 1],
//     [0, 2, 3, 37, 853, 0, 312],
//     [0, 2, 3, 37, 870, 0, 46],
//     [0, 2, 3, 37, 880, 0, 55],
//     [0, 2, 3, 37, 888, 0, 19],
//     [0, 2, 3, 37, 889, 0, 38],
//     [0, 2, 3, 37, 2190, 0, 111],
//     [0, 2, 3, 38, 793, 0, 8],
//     [0, 2, 3, 38, 893, 0, 7],
//     [0, 2, 3, 38, 904, 0, 4],
//     [0, 2, 3, 39, 823, 0, 9],
//     [0, 2, 3, 39, 916, 0, 8],
//     [0, 2, 3, 40, 942, 0, 4],
//     [0, 2, 3, 41, 949, 0, 73],
//     [0, 2, 3, 42, 961, 0, 157],
//     [0, 2, 3, 86, 1095, 0, 50],
//     [0, 2, 3, 115, 1513, 0, 231],
//     [0, 2, 4, 55, 201, 0, 9],
//     [0, 2, 4, 72, 114, 0, 2],
//     [0, 2, 4, 73, 2343, 0, 5],
//     [0, 2, 4, 83, 2942, 0, 29],
//     [0, 2, 4, 84, 257, 0, 4],
//     [0, 2, 5, 4, 79, 0, 61],
//     [0, 2, 5, 4, 2991, 0, 4],
//     [0, 2, 5, 6, 2739, 0, 8],
//     [0, 2, 5, 6, 2864, 0, 25],
//     [0, 2, 5, 7, 2981, 0, 12],
//     [0, 2, 5, 7, 2985, 0, 384],
//     [0, 2, 5, 7, 2991, 0, 114],
//     [0, 2, 5, 126, 1644, 0, 20],
//     [0, 2, 5, 126, 2309, 0, 40],
//     [0, 2, 5, 128, 537, 0, 10],
//     [0, 2, 5, 128, 2140, 0, 7],
//     [0, 2, 5, 128, 2395, 0, 33],
//     [0, 2, 5, 128, 2401, 0, 10],
//     [0, 2, 5, 131, 1824, 0, 5],
//     [0, 2, 5, 131, 1825, 0, 11],
//     [0, 2, 5, 131, 1828, 0, 5],
//     [0, 2, 5, 134, 2283, 0, 8],
//     [0, 2, 5, 134, 2323, 0, 13],
//     [0, 2, 5, 138, 404, 1, 20],
//     [0, 2, 5, 139, 1833, 1, 11],
//     [0, 2, 5, 142, 1703, 0, 75],
//     [0, 2, 6, 30, 571, 0, 113],
//     [0, 2, 6, 30, 1653, 0, 10],
//     [0, 2, 6, 30, 2677, 0, 152],
//     [0, 2, 6, 31, 201, 0, 5],
//     [0, 2, 6, 31, 244, 0, 10],
//     [0, 2, 6, 31, 579, 0, 25],
//     [0, 2, 6, 31, 1802, 0, 12],
//     [0, 2, 6, 98, 1127, 0, 20],
//     [0, 2, 6, 98, 1150, 0, 6],
//     [0, 2, 6, 106, 1433, 0, 21],
//     [0, 2, 6, 106, 2773, 0, 10],
//     [0, 2, 6, 116, 2490, 0, 13],
//     [0, 2, 6, 135, 1821, 0, 12],
//     [0, 2, 6, 135, 2315, 0, 24],
//     [0, 2, 6, 141, 2160, 0, 9],
//     [0, 2, 6, 155, 109, 0, 63],
//     [0, 2, 6, 155, 648, 0, 10],
//     [0, 2, 6, 167, 657, 0, 20],
//     [0, 2, 6, 167, 660, 0, 6],
//     [0, 2, 6, 167, 2490, 0, 9],
//     [0, 2, 6, 167, 2611, 0, 79],
//     [0, 2, 8, 26, 263, 1, 10],
//     [0, 2, 8, 26, 2657, 1, 7],
//     [0, 2, 8, 87, 99, 1, 9],
//     [0, 2, 8, 87, 236, 1, 45],
//     [0, 2, 8, 87, 237, 1, 13],
//     [0, 2, 8, 87, 606, 1, 114],
//     [0, 2, 8, 93, 1169, 0, 4],
//     [0, 2, 8, 93, 1176, 0, 6],
//     [0, 2, 8, 93, 1201, 0, 26],
//     [0, 2, 8, 93, 1281, 0, 3],
//     [0, 2, 8, 93, 2710, 0, 6],
//     [0, 2, 8, 94, 1227, 0, 6],
//     [0, 2, 8, 97, 1129, 0, 10],
//     [0, 2, 8, 97, 1259, 0, 8],
//     [0, 2, 8, 100, 1338, 0, 272],
//     [0, 2, 8, 100, 1345, 0, 20],
//     [0, 2, 8, 100, 1380, 0, 7],
//     [0, 2, 8, 103, 1325, 0, 9],
//     [0, 2, 8, 103, 1326, 0, 24],
//     [0, 2, 8, 103, 1327, 0, 55],
//     [0, 2, 8, 117, 941, 1, 21],
//     [0, 2, 8, 117, 1506, 1, 8],
//     [0, 2, 8, 117, 1882, 1, 5],
//     [0, 2, 8, 117, 2011, 1, 10],
//     [0, 2, 8, 117, 2152, 1, 7],
//     [0, 2, 8, 117, 2155, 1, 5],
//     [0, 2, 8, 151, 2517, 0, 21],
//     [0, 2, 8, 151, 2605, 0, 4],
//     [0, 2, 8, 154, 2516, 0, 9],
//     [0, 2, 8, 154, 2575, 0, 13],
//     [0, 2, 8, 154, 2656, 0, 4],
//     [0, 2, 8, 154, 2658, 0, 5],
//     [0, 2, 8, 163, 2839, 0, 5],
//     [0, 2, 9, 132, 2230, 0, 673],
//     [0, 2, 9, 156, 678, 0, 19],
//     [0, 2, 9, 156, 1497, 0, 9],
//     [0, 2, 9, 156, 2665, 0, 323],
//     [0, 2, 9, 160, 2740, 0, 41],
//     [0, 2, 11, 89, 1176, 0, 4],
//     [0, 2, 11, 89, 1192, 0, 6],
//     [0, 2, 11, 89, 1198, 0, 34],
//     [0, 2, 11, 96, 1235, 0, 18],
//     [0, 2, 11, 96, 1236, 0, 43],
//     [0, 2, 11, 96, 1240, 0, 102],
//     [0, 2, 11, 96, 2446, 0, 7],
//     [0, 2, 11, 105, 1448, 0, 60],
//     [0, 2, 11, 105, 1451, 0, 24],
//     [0, 2, 11, 105, 1454, 0, 91],
//     [0, 2, 11, 105, 1455, 0, 104],
//     [0, 2, 11, 105, 2740, 0, 49],
//     [0, 2, 11, 109, 1508, 0, 654],
//     [0, 2, 11, 162, 392, 1, 40],
//     [0, 2, 11, 162, 1953, 1, 22],
//     [0, 2, 11, 162, 1958, 1, 5],
//     [0, 2, 11, 162, 1960, 1, 5],
//     [0, 2, 11, 162, 1963, 1, 20],
//     [0, 2, 11, 162, 1973, 1, 13],
//     [0, 2, 11, 162, 1981, 1, 24],
//     [0, 2, 11, 162, 1988, 1, 4],
//     [0, 2, 11, 162, 2023, 1, 6],
//     [0, 2, 11, 162, 2034, 1, 10],
//     [0, 2, 11, 162, 2041, 1, 8],
//     [0, 2, 11, 162, 2048, 1, 30],
//     [0, 2, 11, 162, 2290, 1, 13],
//     [0, 2, 11, 162, 2425, 1, 20],
//     [0, 2, 11, 162, 2428, 1, 26],
//     [0, 2, 11, 162, 2695, 1, 12],
//     [0, 2, 11, 162, 2696, 1, 33],
//     [0, 2, 11, 162, 2798, 1, 18],
//     [0, 2, 11, 162, 2814, 1, 10],
//     [0, 2, 11, 162, 2828, 1, 40],
//     [0, 3, 0, 9, 2755, 0, 10],
//     [0, 3, 0, 133, 123, 0, 8],
//     [0, 3, 1, 13, 196, 0, 95],
//     [0, 3, 1, 13, 373, 0, 46],
//     [0, 3, 1, 13, 381, 0, 135],
//     [0, 3, 1, 13, 398, 0, 116],
//     [0, 3, 1, 13, 406, 0, 66],
//     [0, 3, 1, 13, 414, 0, 9],
//     [0, 3, 1, 14, 190, 0, 63],
//     [0, 3, 1, 14, 386, 0, 96],
//     [0, 3, 1, 15, 400, 0, 100],
//     [0, 3, 1, 16, 396, 1, 11],
//     [0, 3, 1, 19, 481, 0, 62],
//     [0, 3, 1, 19, 2664, 0, 39],
//     [0, 3, 1, 20, 440, 0, 40],
//     [0, 3, 1, 20, 500, 0, 32],
//     [0, 3, 1, 22, 451, 1, 7],
//     [0, 3, 1, 24, 468, 0, 101],
//     [0, 3, 3, 34, 741, 0, 7],
//     [0, 3, 3, 34, 799, 0, 18],
//     [0, 3, 3, 34, 800, 0, 51],
//     [0, 3, 3, 34, 808, 0, 79],
//     [0, 3, 3, 35, 666, 0, 15],
//     [0, 3, 3, 35, 812, 0, 12],
//     [0, 3, 3, 36, 823, 0, 46],
//     [0, 3, 3, 36, 849, 0, 43],
//     [0, 3, 3, 38, 780, 0, 8],
//     [0, 3, 3, 38, 786, 0, 6],
//     [0, 3, 3, 38, 893, 0, 63],
//     [0, 3, 3, 38, 902, 0, 39],
//     [0, 3, 3, 38, 903, 0, 49],
//     [0, 3, 3, 38, 904, 0, 96],
//     [0, 3, 3, 39, 902, 0, 7],
//     [0, 3, 3, 39, 916, 0, 32],
//     [0, 3, 3, 41, 949, 0, 12],
//     [0, 3, 3, 41, 951, 0, 68],
//     [0, 3, 3, 42, 961, 0, 162],
//     [0, 3, 3, 42, 963, 0, 71],
//     [0, 3, 3, 86, 993, 0, 4],
//     [0, 3, 3, 86, 994, 0, 82],
//     [0, 3, 3, 86, 1094, 0, 114],
//     [0, 3, 3, 86, 1095, 0, 76],
//     [0, 3, 3, 115, 1513, 0, 105],
//     [0, 3, 4, 57, 516, 0, 3],
//     [0, 3, 4, 57, 2672, 0, 3],
//     [0, 3, 4, 67, 509, 0, 10],
//     [0, 3, 4, 67, 514, 0, 10],
//     [0, 3, 4, 67, 516, 0, 10],
//     [0, 3, 4, 104, 1695, 0, 12],
//     [0, 3, 4, 122, 1989, 0, 3],
//     [0, 3, 5, 1, 2991, 0, 11],
//     [0, 3, 5, 2, 2151, 0, 24],
//     [0, 3, 5, 2, 2991, 0, 10],
//     [0, 3, 5, 4, 79, 0, 80],
//     [0, 3, 5, 7, 2980, 0, 27],
//     [0, 3, 5, 7, 2985, 0, 223],
//     [0, 3, 5, 7, 2988, 1, 51],
//     [0, 3, 5, 7, 2991, 0, 103],
//     [0, 3, 5, 126, 535, 0, 25],
//     [0, 3, 5, 126, 537, 0, 69],
//     [0, 3, 5, 128, 2202, 0, 24],
//     [0, 3, 5, 134, 2283, 0, 15],
//     [0, 3, 5, 138, 404, 1, 33],
//     [0, 3, 5, 142, 1703, 0, 15],
//     [0, 3, 6, 30, 1051, 0, 29],
//     [0, 3, 6, 30, 2176, 0, 176],
//     [0, 3, 6, 31, 1729, 0, 54],
//     [0, 3, 6, 31, 1738, 0, 5],
//     [0, 3, 6, 31, 1769, 0, 6],
//     [0, 3, 6, 31, 1777, 0, 10],
//     [0, 3, 6, 31, 2260, 0, 7],
//     [0, 3, 6, 98, 1150, 0, 5],
//     [0, 3, 6, 98, 1469, 0, 23],
//     [0, 3, 6, 101, 2368, 0, 13],
//     [0, 3, 6, 106, 2773, 0, 236],
//     [0, 3, 6, 106, 2778, 0, 26],
//     [0, 3, 6, 114, 447, 0, 14],
//     [0, 3, 6, 114, 1878, 0, 27],
//     [0, 3, 6, 135, 1757, 0, 12],
//     [0, 3, 6, 135, 2058, 0, 19],
//     [0, 3, 6, 135, 2061, 0, 20],
//     [0, 3, 6, 141, 1020, 0, 4],
//     [0, 3, 6, 141, 1158, 0, 5],
//     [0, 3, 6, 141, 1215, 0, 14],
//     [0, 3, 6, 141, 2070, 0, 4],
//     [0, 3, 6, 167, 1297, 0, 11],
//     [0, 3, 6, 167, 2598, 0, 7],
//     [0, 3, 6, 167, 2612, 0, 163],
//     [0, 3, 6, 167, 2614, 0, 445],
//     [0, 3, 6, 167, 2719, 0, 105],
//     [0, 3, 6, 167, 2867, 0, 30],
//     [0, 3, 8, 44, 223, 1, 7],
//     [0, 3, 8, 87, 236, 1, 23],
//     [0, 3, 8, 87, 237, 1, 5],
//     [0, 3, 8, 91, 1279, 0, 8],
//     [0, 3, 8, 93, 1129, 0, 4],
//     [0, 3, 8, 93, 2709, 0, 13],
//     [0, 3, 8, 97, 1259, 0, 4],
//     [0, 3, 8, 99, 1333, 0, 9],
//     [0, 3, 8, 99, 2362, 0, 26],
//     [0, 3, 8, 100, 1338, 0, 245],
//     [0, 3, 8, 100, 1345, 0, 21],
//     [0, 3, 8, 103, 1326, 0, 11],
//     [0, 3, 8, 103, 1327, 0, 25],
//     [0, 3, 8, 111, 1559, 1, 12],
//     [0, 3, 8, 150, 2578, 0, 11],
//     [0, 3, 9, 49, 1007, 0, 86],
//     [0, 3, 9, 49, 1008, 0, 134],
//     [0, 3, 9, 132, 2230, 0, 661],
//     [0, 3, 9, 156, 2665, 0, 236],
//     [0, 3, 9, 156, 2692, 0, 218],
//     [0, 3, 9, 160, 2740, 0, 70],
//     [0, 3, 10, 77, 2650, 1, 10],
//     [0, 3, 11, 89, 1166, 0, 3],
//     [0, 3, 11, 89, 1198, 0, 9],
//     [0, 3, 11, 89, 2736, 0, 6],
//     [0, 3, 11, 96, 1125, 0, 21],
//     [0, 3, 11, 96, 1169, 0, 6],
//     [0, 3, 11, 96, 1191, 0, 10],
//     [0, 3, 11, 96, 1236, 0, 34],
//     [0, 3, 11, 96, 1240, 0, 143],
//     [0, 3, 11, 96, 1247, 0, 7],
//     [0, 3, 11, 105, 628, 0, 10],
//     [0, 3, 11, 105, 1241, 0, 23],
//     [0, 3, 11, 105, 1447, 0, 7],
//     [0, 3, 11, 105, 1455, 0, 69],
//     [0, 3, 11, 109, 1508, 0, 267],
//     [0, 3, 11, 162, 392, 1, 80],
//     [0, 3, 11, 162, 1865, 1, 33],
//     [0, 3, 11, 162, 1935, 1, 15],
//     [0, 3, 11, 162, 1960, 1, 14],
//     [0, 3, 11, 162, 1981, 1, 18],
//     [0, 3, 11, 162, 2786, 1, 10],
//     [0, 3, 11, 162, 2798, 1, 34],
//     [0, 3, 11, 162, 2828, 1, 27],
//     [0, 4, 0, 9, 134, 0, 25],
//     [0, 4, 0, 133, 123, 0, 41],
//     [0, 4, 0, 133, 2755, 0, 6],
//     [0, 4, 1, 13, 196, 0, 26],
//     [0, 4, 1, 13, 373, 0, 78],
//     [0, 4, 1, 13, 381, 0, 175],
//     [0, 4, 1, 13, 398, 0, 31],
//     [0, 4, 1, 13, 406, 0, 62],
//     [0, 4, 1, 13, 414, 0, 22],
//     [0, 4, 1, 14, 190, 0, 27],
//     [0, 4, 1, 14, 386, 0, 60],
//     [0, 4, 1, 15, 400, 0, 10],
//     [0, 4, 1, 16, 396, 1, 10],
//     [0, 4, 1, 19, 425, 0, 15],
//     [0, 4, 1, 19, 481, 0, 78],
//     [0, 4, 1, 20, 440, 0, 15],
//     [0, 4, 1, 20, 500, 0, 38],
//     [0, 4, 1, 22, 451, 1, 36],
//     [0, 4, 1, 22, 452, 1, 7],
//     [0, 4, 1, 24, 468, 0, 34],
//     [0, 4, 2, 10, 555, 0, 6],
//     [0, 4, 3, 34, 800, 0, 71],
//     [0, 4, 3, 34, 802, 0, 16],
//     [0, 4, 3, 34, 808, 0, 273],
//     [0, 4, 3, 34, 811, 0, 7],
//     [0, 4, 3, 35, 670, 0, 41],
//     [0, 4, 3, 35, 812, 0, 65],
//     [0, 4, 3, 35, 2703, 0, 9],
//     [0, 4, 3, 36, 847, 0, 44],
//     [0, 4, 3, 37, 822, 0, 14],
//     [0, 4, 3, 37, 847, 0, 15],
//     [0, 4, 3, 38, 786, 0, 46],
//     [0, 4, 3, 38, 893, 0, 80],
//     [0, 4, 3, 38, 902, 0, 67],
//     [0, 4, 3, 38, 903, 0, 72],
//     [0, 4, 3, 38, 904, 0, 71],
//     [0, 4, 3, 39, 916, 0, 35],
//     [0, 4, 3, 39, 929, 0, 5],
//     [0, 4, 3, 39, 965, 0, 2],
//     [0, 4, 3, 40, 940, 0, 15],
//     [0, 4, 3, 42, 769, 0, 30],
//     [0, 4, 3, 42, 961, 0, 194],
//     [0, 4, 3, 43, 967, 0, 9],
//     [0, 4, 3, 86, 994, 0, 44],
//     [0, 4, 3, 86, 1095, 0, 103],
//     [0, 4, 3, 86, 2359, 0, 7],
//     [0, 4, 4, 55, 622, 0, 5],
//     [0, 4, 4, 74, 516, 0, 5],
//     [0, 4, 4, 74, 2475, 0, 10],
//     [0, 4, 4, 122, 1885, 0, 45],
//     [0, 4, 5, 2, 2151, 0, 19],
//     [0, 4, 5, 4, 79, 0, 86],
//     [0, 4, 5, 7, 2981, 0, 8],
//     [0, 4, 5, 7, 2985, 0, 240],
//     [0, 4, 5, 7, 2988, 1, 46],
//     [0, 4, 5, 7, 2991, 0, 66],
//     [0, 4, 5, 7, 3001, 1, 14],
//     [0, 4, 5, 126, 535, 0, 27],
//     [0, 4, 5, 126, 538, 0, 10],
//     [0, 4, 5, 126, 1492, 0, 30],
//     [0, 4, 5, 126, 1639, 0, 10],
//     [0, 4, 5, 128, 104, 0, 11],
//     [0, 4, 5, 128, 537, 0, 35],
//     [0, 4, 5, 128, 2310, 0, 28],
//     [0, 4, 5, 128, 2401, 0, 15],
//     [0, 4, 5, 131, 1824, 0, 6],
//     [0, 4, 5, 134, 2283, 0, 13],
//     [0, 4, 5, 138, 404, 1, 81],
//     [0, 4, 5, 138, 2745, 1, 5],
//     [0, 4, 5, 142, 1703, 0, 19],
//     [0, 4, 5, 144, 2180, 0, 5],
//     [0, 4, 6, 31, 202, 0, 19],
//     [0, 4, 6, 31, 1800, 0, 3],
//     [0, 4, 6, 31, 2260, 0, 26],
//     [0, 4, 6, 51, 2305, 0, 233],
//     [0, 4, 6, 101, 1064, 0, 9],
//     [0, 4, 6, 101, 1349, 0, 9],
//     [0, 4, 6, 106, 1012, 0, 10],
//     [0, 4, 6, 106, 2395, 0, 3],
//     [0, 4, 6, 106, 2773, 0, 104],
//     [0, 4, 6, 114, 447, 0, 28],
//     [0, 4, 6, 114, 1840, 0, 230],
//     [0, 4, 6, 114, 1878, 0, 10],
//     [0, 4, 6, 116, 60, 0, 12],
//     [0, 4, 6, 129, 1291, 0, 27],
//     [0, 4, 6, 129, 2167, 0, 52],
//     [0, 4, 6, 129, 2168, 0, 209],
//     [0, 4, 6, 135, 1742, 0, 5],
//     [0, 4, 6, 135, 1744, 0, 3],
//     [0, 4, 6, 135, 1751, 0, 53],
//     [0, 4, 6, 135, 1752, 0, 10],
//     [0, 4, 6, 135, 1755, 0, 7],
//     [0, 4, 6, 135, 1772, 0, 10],
//     [0, 4, 6, 135, 2314, 0, 13],
//     [0, 4, 6, 135, 2316, 0, 5],
//     [0, 4, 6, 155, 292, 0, 89],
//     [0, 4, 6, 155, 1466, 0, 29],
//     [0, 4, 6, 155, 1765, 0, 4],
//     [0, 4, 6, 155, 2337, 0, 14],
//     [0, 4, 6, 155, 2718, 0, 25],
//     [0, 4, 6, 155, 2734, 0, 3],
//     [0, 4, 6, 167, 731, 0, 9],
//     [0, 4, 6, 167, 1465, 0, 36],
//     [0, 4, 6, 167, 2352, 0, 31],
//     [0, 4, 6, 167, 2456, 0, 96],
//     [0, 4, 6, 167, 2538, 0, 50],
//     [0, 4, 6, 167, 2588, 0, 144],
//     [0, 4, 6, 167, 2611, 0, 79],
//     [0, 4, 7, 166, 2960, 0, 55],
//     [0, 4, 8, 44, 236, 1, 9],
//     [0, 4, 8, 87, 236, 1, 7],
//     [0, 4, 8, 97, 1259, 0, 6],
//     [0, 4, 8, 97, 1260, 0, 8],
//     [0, 4, 8, 100, 1338, 0, 252],
//     [0, 4, 8, 100, 1345, 0, 14],
//     [0, 4, 8, 103, 1326, 0, 36],
//     [0, 4, 8, 103, 1327, 0, 48],
//     [0, 4, 8, 107, 1497, 0, 6],
//     [0, 4, 8, 117, 1869, 1, 24],
//     [0, 4, 8, 117, 1871, 1, 11],
//     [0, 4, 8, 150, 107, 0, 17],
//     [0, 4, 8, 150, 1118, 0, 6],
//     [0, 4, 8, 150, 2921, 0, 60],
//     [0, 4, 8, 151, 2729, 0, 18],
//     [0, 4, 8, 157, 2732, 1, 6],
//     [0, 4, 9, 49, 1007, 0, 91],
//     [0, 4, 9, 132, 2230, 0, 1064],
//     [0, 4, 9, 156, 2665, 0, 274],
//     [0, 4, 9, 160, 2740, 0, 55],
//     [0, 4, 10, 12, 352, 1, 10],
//     [0, 4, 10, 12, 355, 1, 6],
//     [0, 4, 10, 12, 2448, 1, 9],
//     [0, 4, 10, 77, 2650, 1, 8],
//     [0, 4, 11, 89, 1144, 0, 14],
//     [0, 4, 11, 89, 1165, 0, 10],
//     [0, 4, 11, 96, 1169, 0, 14],
//     [0, 4, 11, 96, 1235, 0, 17],
//     [0, 4, 11, 96, 1240, 0, 94],
//     [0, 4, 11, 96, 1283, 0, 30],
//     [0, 4, 11, 105, 1398, 0, 5],
//     [0, 4, 11, 105, 1455, 0, 171],
//     [0, 4, 11, 105, 2740, 0, 32],
//     [0, 4, 11, 109, 1508, 0, 287],
//     [0, 4, 11, 162, 392, 1, 35],
//     [0, 4, 11, 162, 1935, 1, 7],
//     [0, 4, 11, 162, 1953, 1, 17],
//     [0, 4, 11, 162, 1958, 1, 7],
//     [0, 4, 11, 162, 1960, 1, 51],
//     [0, 4, 11, 162, 1963, 1, 32],
//     [0, 4, 11, 162, 1968, 1, 10],
//     [0, 4, 11, 162, 1981, 1, 15],
//     [0, 4, 11, 162, 2798, 1, 28],
//     [0, 4, 11, 162, 2809, 1, 21],
//     [0, 4, 11, 162, 2828, 1, 40],
//     [4, 0, 0, 133, 2248, 0, 45],
//     [4, 0, 2, 10, 2715, 0, 5],
//     [4, 0, 2, 10, 2950, 0, 15],
//     [4, 0, 11, 162, 2848, 1, 5],
//     [4, 1, 0, 9, 135, 0, 52],
//     [4, 1, 0, 9, 2302, 0, 6],
//     [4, 1, 0, 9, 2953, 0, 12],
//     [4, 1, 0, 133, 123, 0, 147],
//     [4, 1, 0, 133, 139, 0, 18],
//     [4, 1, 0, 133, 1625, 0, 60],
//     [4, 1, 1, 13, 374, 0, 59],
//     [4, 1, 1, 13, 377, 0, 58],
//     [4, 1, 1, 13, 390, 0, 79],
//     [4, 1, 1, 13, 391, 0, 132],
//     [4, 1, 1, 13, 412, 0, 191],
//     [4, 1, 1, 13, 413, 0, 135],
//     [4, 1, 1, 13, 422, 0, 40],
//     [4, 1, 1, 13, 489, 0, 5],
//     [4, 1, 1, 13, 1058, 0, 81],
//     [4, 1, 1, 13, 2234, 0, 120],
//     [4, 1, 1, 13, 2714, 0, 121],
//     [4, 1, 1, 14, 386, 0, 84],
//     [4, 1, 1, 14, 489, 0, 90],
//     [4, 1, 1, 19, 174, 0, 105],
//     [4, 1, 1, 19, 463, 0, 31],
//     [4, 1, 1, 19, 464, 0, 66],
//     [4, 1, 1, 19, 471, 0, 66],
//     [4, 1, 1, 19, 495, 0, 46],
//     [4, 1, 1, 20, 440, 0, 168],
//     [4, 1, 1, 20, 467, 0, 32],
//     [4, 1, 1, 22, 457, 1, 48],
//     [4, 1, 2, 10, 293, 0, 51],
//     [4, 1, 2, 10, 555, 0, 50],
//     [4, 1, 2, 10, 2715, 0, 151],
//     [4, 1, 2, 10, 2950, 0, 123],
//     [4, 1, 2, 140, 2143, 0, 218],
//     [4, 1, 2, 140, 2419, 0, 115],
//     [4, 1, 2, 140, 2420, 0, 135],
//     [4, 1, 2, 140, 2712, 0, 9],
//     [4, 1, 2, 140, 2713, 0, 277],
//     [4, 1, 3, 33, 797, 0, 23],
//     [4, 1, 3, 34, 800, 0, 25],
//     [4, 1, 3, 34, 804, 0, 3],
//     [4, 1, 3, 35, 812, 0, 34],
//     [4, 1, 3, 36, 823, 0, 116],
//     [4, 1, 3, 36, 827, 0, 11],
//     [4, 1, 3, 36, 828, 0, 3],
//     [4, 1, 3, 36, 2187, 0, 5],
//     [4, 1, 3, 37, 748, 0, 29],
//     [4, 1, 3, 37, 863, 0, 8],
//     [4, 1, 3, 37, 865, 0, 11],
//     [4, 1, 3, 37, 869, 0, 15],
//     [4, 1, 3, 37, 885, 0, 14],
//     [4, 1, 3, 40, 764, 0, 26],
//     [4, 1, 3, 40, 765, 0, 41],
//     [4, 1, 3, 41, 768, 0, 40],
//     [4, 1, 3, 41, 949, 0, 40],
//     [4, 1, 3, 41, 956, 0, 19],
//     [4, 1, 3, 42, 769, 0, 7],
//     [4, 1, 3, 42, 961, 0, 10],
//     [4, 1, 3, 43, 965, 0, 44],
//     [4, 1, 4, 52, 568, 0, 12],
//     [4, 1, 4, 56, 43, 0, 6],
//     [4, 1, 4, 56, 633, 0, 61],
//     [4, 1, 4, 58, 1221, 0, 5],
//     [4, 1, 4, 58, 1222, 0, 14],
//     [4, 1, 4, 66, 2141, 0, 10],
//     [4, 1, 4, 72, 1054, 0, 5],
//     [4, 1, 4, 85, 1344, 0, 5],
//     [4, 1, 5, 1, 1566, 0, 4],
//     [4, 1, 5, 1, 2127, 0, 16],
//     [4, 1, 5, 4, 76, 0, 165],
//     [4, 1, 5, 4, 158, 0, 111],
//     [4, 1, 5, 4, 2125, 0, 7],
//     [4, 1, 5, 4, 2985, 0, 46],
//     [4, 1, 5, 6, 156, 0, 8],
//     [4, 1, 5, 7, 2985, 0, 208],
//     [4, 1, 5, 7, 2991, 0, 10],
//     [4, 1, 5, 126, 535, 0, 15],
//     [4, 1, 5, 128, 1034, 0, 19],
//     [4, 1, 5, 128, 2395, 0, 103],
//     [4, 1, 5, 128, 2399, 0, 8],
//     [4, 1, 5, 128, 2401, 0, 123],
//     [4, 1, 5, 134, 2265, 0, 34],
//     [4, 1, 5, 142, 1703, 0, 87],
//     [4, 1, 5, 142, 1704, 0, 8],
//     [4, 1, 6, 30, 2679, 0, 398],
//     [4, 1, 6, 30, 2733, 0, 15],
//     [4, 1, 6, 31, 625, 0, 6],
//     [4, 1, 6, 31, 1288, 0, 17],
//     [4, 1, 6, 98, 1221, 0, 5],
//     [4, 1, 6, 98, 1473, 0, 5],
//     [4, 1, 6, 113, 2909, 0, 3],
//     [4, 1, 6, 116, 288, 0, 38],
//     [4, 1, 6, 116, 2197, 0, 59],
//     [4, 1, 6, 120, 1949, 0, 10],
//     [4, 1, 6, 129, 262, 0, 15],
//     [4, 1, 6, 129, 550, 0, 18],
//     [4, 1, 6, 129, 1643, 0, 65],
//     [4, 1, 6, 141, 273, 0, 156],
//     [4, 1, 6, 155, 1442, 0, 3],
//     [4, 1, 6, 155, 2684, 0, 6],
//     [4, 1, 8, 87, 225, 1, 7],
//     [4, 1, 8, 87, 236, 1, 21],
//     [4, 1, 8, 87, 240, 1, 4],
//     [4, 1, 8, 87, 692, 1, 11],
//     [4, 1, 8, 87, 723, 1, 4],
//     [4, 1, 8, 87, 733, 1, 14],
//     [4, 1, 8, 93, 1169, 0, 7],
//     [4, 1, 8, 93, 1201, 0, 25],
//     [4, 1, 8, 97, 1259, 0, 9],
//     [4, 1, 8, 100, 1327, 0, 6],
//     [4, 1, 8, 100, 1338, 0, 465],
//     [4, 1, 8, 100, 1345, 0, 114],
//     [4, 1, 8, 103, 1326, 0, 44],
//     [4, 1, 8, 103, 1327, 0, 47],
//     [4, 1, 8, 107, 1497, 0, 4],
//     [4, 1, 8, 110, 1532, 1, 7],
//     [4, 1, 8, 110, 1535, 1, 7],
//     [4, 1, 8, 110, 1610, 1, 3],
//     [4, 1, 8, 111, 1557, 1, 10],
//     [4, 1, 8, 111, 1986, 1, 4],
//     [4, 1, 8, 117, 150, 1, 7],
//     [4, 1, 8, 117, 699, 1, 5],
//     [4, 1, 8, 117, 1843, 1, 7],
//     [4, 1, 8, 117, 1844, 1, 13],
//     [4, 1, 8, 117, 2169, 1, 10],
//     [4, 1, 8, 117, 2813, 1, 15],
//     [4, 1, 8, 164, 246, 1, 2],
//     [4, 1, 8, 164, 1053, 1, 3],
//     [4, 1, 8, 164, 1975, 1, 5],
//     [4, 1, 8, 164, 2909, 1, 5],
//     [4, 1, 8, 164, 2910, 1, 6],
//     [4, 1, 9, 132, 2231, 0, 305],
//     [4, 1, 9, 156, 2665, 0, 819],
//     [4, 1, 9, 160, 2740, 0, 65],
//     [4, 1, 11, 96, 1236, 0, 15],
//     [4, 1, 11, 96, 1240, 0, 72],
//     [4, 1, 11, 96, 1283, 0, 5],
//     [4, 1, 11, 105, 1455, 0, 58],
//     [4, 1, 11, 109, 1508, 0, 590],
//     [4, 1, 11, 109, 1509, 0, 11],
//     [4, 1, 11, 109, 2181, 0, 12],
//     [4, 1, 11, 124, 2798, 0, 6],
//     [4, 1, 11, 162, 1925, 1, 12],
//     [4, 1, 11, 162, 1926, 1, 8],
//     [4, 1, 11, 162, 1935, 1, 110],
//     [4, 1, 11, 162, 1955, 1, 13],
//     [4, 1, 11, 162, 1960, 1, 79],
//     [4, 1, 11, 162, 1961, 1, 12],
//     [4, 1, 11, 162, 1966, 1, 14],
//     [4, 1, 11, 162, 1969, 1, 10],
//     [4, 1, 11, 162, 1992, 1, 20],
//     [4, 1, 11, 162, 2012, 1, 56],
//     [4, 1, 11, 162, 2019, 1, 5],
//     [4, 1, 11, 162, 2146, 1, 8],
//     [4, 1, 11, 162, 2353, 1, 7],
//     [4, 1, 11, 162, 2798, 1, 30],
//     [4, 1, 11, 162, 2801, 1, 16],
//     [4, 1, 11, 162, 2831, 1, 10],
//     [4, 1, 11, 162, 2834, 1, 13],
//     [4, 2, 0, 9, 2302, 0, 6],
//     [4, 2, 0, 133, 123, 0, 12],
//     [4, 2, 0, 133, 132, 0, 6],
//     [4, 2, 0, 133, 135, 0, 60],
//     [4, 2, 0, 133, 144, 0, 40],
//     [4, 2, 0, 133, 145, 0, 10],
//     [4, 2, 0, 133, 2296, 0, 10],
//     [4, 2, 0, 133, 2955, 0, 70],
//     [4, 2, 1, 13, 374, 0, 50],
//     [4, 2, 1, 13, 377, 0, 18],
//     [4, 2, 1, 13, 390, 0, 74],
//     [4, 2, 1, 13, 391, 0, 39],
//     [4, 2, 1, 13, 412, 0, 313],
//     [4, 2, 1, 13, 413, 0, 153],
//     [4, 2, 1, 13, 1058, 0, 66],
//     [4, 2, 1, 13, 2714, 0, 223],
//     [4, 2, 1, 14, 181, 0, 114],
//     [4, 2, 1, 14, 182, 0, 371],
//     [4, 2, 1, 14, 379, 0, 35],
//     [4, 2, 1, 14, 386, 0, 35],
//     [4, 2, 1, 16, 402, 1, 71],
//     [4, 2, 1, 19, 174, 0, 82],
//     [4, 2, 1, 19, 445, 0, 16],
//     [4, 2, 1, 19, 463, 0, 87],
//     [4, 2, 1, 19, 464, 0, 86],
//     [4, 2, 1, 19, 471, 0, 179],
//     [4, 2, 1, 19, 495, 0, 47],
//     [4, 2, 1, 20, 440, 0, 84],
//     [4, 2, 1, 20, 467, 0, 34],
//     [4, 2, 2, 10, 293, 0, 79],
//     [4, 2, 2, 10, 555, 0, 126],
//     [4, 2, 2, 10, 556, 0, 13],
//     [4, 2, 2, 10, 2711, 0, 4],
//     [4, 2, 2, 10, 2715, 0, 160],
//     [4, 2, 2, 10, 2950, 0, 39],
//     [4, 2, 2, 140, 2143, 0, 202],
//     [4, 2, 2, 140, 2419, 0, 87],
//     [4, 2, 2, 140, 2420, 0, 361],
//     [4, 2, 2, 140, 2713, 0, 318],
//     [4, 2, 3, 34, 800, 0, 20],
//     [4, 2, 3, 34, 804, 0, 6],
//     [4, 2, 3, 34, 806, 0, 7],
//     [4, 2, 3, 35, 742, 0, 10],
//     [4, 2, 3, 35, 812, 0, 16],
//     [4, 2, 3, 36, 746, 0, 10],
//     [4, 2, 3, 36, 823, 0, 95],
//     [4, 2, 3, 36, 828, 0, 12],
//     [4, 2, 3, 36, 844, 0, 7],
//     [4, 2, 3, 37, 749, 0, 19],
//     [4, 2, 3, 37, 827, 0, 9],
//     [4, 2, 3, 37, 853, 0, 33],
//     [4, 2, 3, 37, 862, 0, 17],
//     [4, 2, 3, 37, 863, 0, 56],
//     [4, 2, 3, 37, 865, 0, 7],
//     [4, 2, 3, 37, 869, 0, 49],
//     [4, 2, 3, 37, 885, 0, 48],
//     [4, 2, 3, 37, 974, 0, 7],
//     [4, 2, 3, 37, 1893, 0, 34],
//     [4, 2, 3, 38, 911, 0, 5],
//     [4, 2, 3, 39, 916, 0, 18],
//     [4, 2, 3, 40, 765, 0, 32],
//     [4, 2, 3, 41, 768, 0, 40],
//     [4, 2, 3, 41, 958, 0, 6],
//     [4, 2, 4, 57, 1407, 0, 4],
//     [4, 2, 4, 62, 15, 0, 4],
//     [4, 2, 4, 67, 516, 0, 19],
//     [4, 2, 4, 67, 520, 0, 10],
//     [4, 2, 4, 81, 250, 0, 3],
//     [4, 2, 4, 84, 257, 0, 3],
//     [4, 2, 4, 85, 2975, 0, 222],
//     [4, 2, 5, 1, 87, 0, 4],
//     [4, 2, 5, 1, 1566, 0, 5],
//     [4, 2, 5, 1, 1568, 0, 10],
//     [4, 2, 5, 1, 1585, 0, 16],
//     [4, 2, 5, 3, 74, 0, 31],
//     [4, 2, 5, 4, 158, 0, 179],
//     [4, 2, 5, 7, 2300, 1, 8],
//     [4, 2, 5, 7, 2395, 0, 8],
//     [4, 2, 5, 7, 2981, 0, 17],
//     [4, 2, 5, 7, 2985, 0, 293],
//     [4, 2, 5, 7, 2991, 0, 15],
//     [4, 2, 5, 128, 2395, 0, 97],
//     [4, 2, 5, 128, 2399, 0, 21],
//     [4, 2, 5, 128, 2401, 0, 76],
//     [4, 2, 5, 134, 2283, 0, 27],
//     [4, 2, 5, 142, 1703, 0, 75],
//     [4, 2, 5, 142, 1704, 0, 25],
//     [4, 2, 6, 30, 560, 0, 11],
//     [4, 2, 6, 30, 561, 0, 114],
//     [4, 2, 6, 30, 2102, 0, 73],
//     [4, 2, 6, 31, 584, 0, 12],
//     [4, 2, 6, 32, 1, 0, 2],
//     [4, 2, 6, 32, 2, 0, 3],
//     [4, 2, 6, 32, 663, 0, 13],
//     [4, 2, 6, 101, 1362, 0, 5],
//     [4, 2, 6, 101, 2467, 0, 10],
//     [4, 2, 6, 106, 1691, 0, 8],
//     [4, 2, 6, 113, 8, 0, 4],
//     [4, 2, 6, 113, 1542, 0, 9],
//     [4, 2, 6, 113, 2903, 0, 5],
//     [4, 2, 6, 114, 1697, 0, 9],
//     [4, 2, 6, 116, 1683, 0, 23],
//     [4, 2, 6, 125, 1052, 0, 7],
//     [4, 2, 6, 125, 2103, 0, 16],
//     [4, 2, 6, 125, 2903, 0, 4],
//     [4, 2, 6, 125, 2909, 0, 18],
//     [4, 2, 6, 135, 1793, 0, 25],
//     [4, 2, 6, 135, 2286, 0, 22],
//     [4, 2, 6, 155, 2671, 0, 4],
//     [4, 2, 6, 167, 1294, 0, 9],
//     [4, 2, 6, 167, 1303, 0, 13],
//     [4, 2, 6, 167, 1304, 0, 276],
//     [4, 2, 6, 167, 1309, 0, 186],
//     [4, 2, 6, 167, 1426, 0, 3],
//     [4, 2, 6, 167, 2103, 0, 10],
//     [4, 2, 6, 167, 2450, 0, 16],
//     [4, 2, 6, 167, 2509, 0, 29],
//     [4, 2, 6, 167, 2516, 0, 61],
//     [4, 2, 6, 167, 2542, 0, 3],
//     [4, 2, 6, 167, 2608, 0, 13],
//     [4, 2, 8, 87, 236, 1, 10],
//     [4, 2, 8, 92, 1280, 0, 4],
//     [4, 2, 8, 93, 1169, 0, 12],
//     [4, 2, 8, 97, 1129, 0, 17],
//     [4, 2, 8, 97, 1254, 0, 6],
//     [4, 2, 8, 97, 1256, 0, 6],
//     [4, 2, 8, 97, 1259, 0, 12],
//     [4, 2, 8, 97, 1284, 0, 12],
//     [4, 2, 8, 100, 1326, 0, 5],
//     [4, 2, 8, 100, 1338, 0, 308],
//     [4, 2, 8, 100, 1345, 0, 65],
//     [4, 2, 8, 103, 1326, 0, 26],
//     [4, 2, 8, 103, 1327, 0, 72],
//     [4, 2, 8, 110, 1532, 1, 4],
//     [4, 2, 8, 110, 1976, 1, 18],
//     [4, 2, 8, 110, 1986, 1, 20],
//     [4, 2, 8, 110, 2033, 1, 7],
//     [4, 2, 8, 110, 2055, 1, 24],
//     [4, 2, 8, 110, 2910, 1, 4],
//     [4, 2, 8, 110, 2913, 1, 6],
//     [4, 2, 8, 111, 1558, 1, 5],
//     [4, 2, 8, 117, 331, 1, 20],
//     [4, 2, 8, 117, 1626, 1, 9],
//     [4, 2, 8, 117, 1627, 1, 8],
//     [4, 2, 8, 117, 1628, 1, 20],
//     [4, 2, 8, 117, 2813, 1, 25],
//     [4, 2, 8, 150, 2523, 0, 5],
//     [4, 2, 8, 150, 2529, 0, 12],
//     [4, 2, 8, 150, 2531, 0, 5],
//     [4, 2, 8, 164, 689, 1, 7],
//     [4, 2, 8, 164, 1530, 1, 7],
//     [4, 2, 8, 164, 1584, 1, 4],
//     [4, 2, 8, 164, 1608, 1, 3],
//     [4, 2, 8, 164, 1915, 1, 11],
//     [4, 2, 8, 164, 1978, 1, 4],
//     [4, 2, 8, 164, 1984, 1, 6],
//     [4, 2, 8, 164, 2148, 1, 7],
//     [4, 2, 8, 164, 2909, 1, 3],
//     [4, 2, 8, 164, 2920, 1, 10],
//     [4, 2, 9, 132, 2231, 0, 872],
//     [4, 2, 9, 156, 2665, 0, 241],
//     [4, 2, 10, 77, 1112, 1, 12],
//     [4, 2, 11, 89, 1121, 0, 11],
//     [4, 2, 11, 89, 1122, 0, 20],
//     [4, 2, 11, 89, 1176, 0, 6],
//     [4, 2, 11, 89, 1198, 0, 17],
//     [4, 2, 11, 89, 2440, 0, 19],
//     [4, 2, 11, 96, 1236, 0, 39],
//     [4, 2, 11, 96, 1240, 0, 43],
//     [4, 2, 11, 105, 1455, 0, 179],
//     [4, 2, 11, 105, 1464, 0, 21],
//     [4, 2, 11, 105, 1498, 0, 8],
//     [4, 2, 11, 105, 2740, 0, 57],
//     [4, 2, 11, 109, 1423, 0, 5],
//     [4, 2, 11, 109, 1436, 0, 4],
//     [4, 2, 11, 109, 1508, 0, 368],
//     [4, 2, 11, 109, 1509, 0, 11],
//     [4, 2, 11, 124, 2910, 0, 9],
//     [4, 2, 11, 162, 336, 1, 34],
//     [4, 2, 11, 162, 1926, 1, 5],
//     [4, 2, 11, 162, 1931, 1, 15],
//     [4, 2, 11, 162, 1935, 1, 39],
//     [4, 2, 11, 162, 1939, 1, 13],
//     [4, 2, 11, 162, 1955, 1, 30],
//     [4, 2, 11, 162, 1958, 1, 13],
//     [4, 2, 11, 162, 1960, 1, 50],
//     [4, 2, 11, 162, 1969, 1, 20],
//     [4, 2, 11, 162, 1981, 1, 20],
//     [4, 2, 11, 162, 2000, 1, 10],
//     [4, 2, 11, 162, 2145, 1, 6],
//     [4, 2, 11, 162, 2798, 1, 26],
//     [4, 2, 11, 162, 2831, 1, 44],
//     [4, 3, 0, 133, 123, 0, 28],
//     [4, 3, 0, 133, 139, 0, 77],
//     [4, 3, 1, 13, 374, 0, 53],
//     [4, 3, 1, 13, 377, 0, 84],
//     [4, 3, 1, 13, 412, 0, 196],
//     [4, 3, 1, 13, 416, 0, 225],
//     [4, 3, 1, 13, 1058, 0, 55],
//     [4, 3, 1, 13, 2234, 0, 64],
//     [4, 3, 1, 13, 2714, 0, 142],
//     [4, 3, 1, 14, 374, 0, 7],
//     [4, 3, 1, 14, 386, 0, 28],
//     [4, 3, 1, 14, 390, 0, 103],
//     [4, 3, 1, 16, 402, 1, 36],
//     [4, 3, 1, 19, 174, 0, 57],
//     [4, 3, 1, 19, 427, 0, 67],
//     [4, 3, 1, 19, 463, 0, 84],
//     [4, 3, 1, 19, 464, 0, 66],
//     [4, 3, 1, 19, 471, 0, 50],
//     [4, 3, 1, 19, 495, 0, 44],
//     [4, 3, 1, 20, 440, 0, 195],
//     [4, 3, 1, 20, 467, 0, 31],
//     [4, 3, 1, 22, 451, 1, 44],
//     [4, 3, 2, 10, 293, 0, 53],
//     [4, 3, 2, 10, 555, 0, 42],
//     [4, 3, 2, 10, 2715, 0, 171],
//     [4, 3, 2, 10, 2950, 0, 63],
//     [4, 3, 2, 112, 1661, 0, 17],
//     [4, 3, 2, 140, 2143, 0, 227],
//     [4, 3, 2, 140, 2419, 0, 130],
//     [4, 3, 2, 140, 2420, 0, 212],
//     [4, 3, 2, 140, 2713, 0, 235],
//     [4, 3, 3, 34, 2298, 0, 5],
//     [4, 3, 3, 35, 812, 0, 54],
//     [4, 3, 3, 36, 746, 0, 16],
//     [4, 3, 3, 37, 869, 0, 7],
//     [4, 3, 3, 38, 53, 0, 4],
//     [4, 3, 3, 38, 229, 0, 16],
//     [4, 3, 3, 38, 893, 0, 78],
//     [4, 3, 3, 38, 910, 0, 5],
//     [4, 3, 3, 38, 911, 0, 24],
//     [4, 3, 3, 39, 758, 0, 6],
//     [4, 3, 3, 39, 916, 0, 12],
//     [4, 3, 3, 39, 928, 0, 5],
//     [4, 3, 3, 39, 1893, 0, 4],
//     [4, 3, 3, 40, 765, 0, 20],
//     [4, 3, 3, 40, 940, 0, 20],
//     [4, 3, 3, 41, 768, 0, 42],
//     [4, 3, 3, 41, 949, 0, 35],
//     [4, 3, 3, 41, 958, 0, 5],
//     [4, 3, 3, 42, 961, 0, 29],
//     [4, 3, 3, 43, 965, 0, 21],
//     [4, 3, 4, 57, 514, 0, 10],
//     [4, 3, 4, 62, 1594, 0, 47],
//     [4, 3, 4, 67, 516, 0, 8],
//     [4, 3, 4, 67, 520, 0, 5],
//     [4, 3, 4, 67, 2859, 0, 12],
//     [4, 3, 4, 72, 111, 0, 15],
//     [4, 3, 4, 72, 112, 0, 5],
//     [4, 3, 4, 72, 1813, 0, 9],
//     [4, 3, 4, 74, 2550, 0, 6],
//     [4, 3, 4, 82, 1099, 0, 6],
//     [4, 3, 4, 118, 1867, 0, 22],
//     [4, 3, 4, 165, 1589, 0, 13],
//     [4, 3, 5, 1, 1569, 0, 7],
//     [4, 3, 5, 2, 2930, 0, 15],
//     [4, 3, 5, 4, 158, 0, 117],
//     [4, 3, 5, 7, 2985, 0, 71],
//     [4, 3, 5, 128, 2395, 0, 35],
//     [4, 3, 5, 128, 2401, 0, 22],
//     [4, 3, 5, 134, 1827, 0, 5],
//     [4, 3, 5, 134, 2283, 0, 16],
//     [4, 3, 5, 137, 305, 1, 33],
//     [4, 3, 5, 137, 2332, 1, 16],
//     [4, 3, 5, 142, 1703, 0, 76],
//     [4, 3, 5, 142, 1704, 0, 6],
//     [4, 3, 5, 144, 2209, 0, 4],
//     [4, 3, 6, 98, 1148, 0, 19],
//     [4, 3, 6, 101, 1359, 0, 5],
//     [4, 3, 6, 101, 1361, 0, 4],
//     [4, 3, 6, 101, 1366, 0, 2],
//     [4, 3, 6, 101, 2376, 0, 22],
//     [4, 3, 6, 113, 1544, 0, 94],
//     [4, 3, 6, 113, 1572, 0, 17],
//     [4, 3, 6, 113, 1573, 0, 13],
//     [4, 3, 6, 113, 1577, 0, 46],
//     [4, 3, 6, 113, 1607, 0, 36],
//     [4, 3, 6, 113, 2036, 0, 4],
//     [4, 3, 6, 113, 2877, 0, 6],
//     [4, 3, 6, 113, 2879, 0, 12],
//     [4, 3, 6, 113, 2898, 0, 4],
//     [4, 3, 6, 113, 2900, 0, 9],
//     [4, 3, 6, 113, 2909, 0, 3],
//     [4, 3, 6, 113, 2910, 0, 34],
//     [4, 3, 6, 113, 2912, 0, 27],
//     [4, 3, 6, 113, 2917, 0, 5],
//     [4, 3, 6, 114, 1594, 0, 9],
//     [4, 3, 6, 114, 1890, 0, 16],
//     [4, 3, 6, 116, 1683, 0, 31],
//     [4, 3, 6, 116, 1686, 0, 9],
//     [4, 3, 6, 116, 2116, 0, 5],
//     [4, 3, 6, 116, 2489, 0, 8],
//     [4, 3, 6, 116, 2881, 0, 16],
//     [4, 3, 6, 116, 2882, 0, 12],
//     [4, 3, 6, 141, 283, 0, 10],
//     [4, 3, 6, 167, 2481, 0, 9],
//     [4, 3, 6, 167, 2624, 0, 4],
//     [4, 3, 6, 167, 3010, 0, 9],
//     [4, 3, 8, 26, 1129, 1, 4],
//     [4, 3, 8, 87, 208, 1, 25],
//     [4, 3, 8, 87, 236, 1, 47],
//     [4, 3, 8, 87, 712, 1, 3],
//     [4, 3, 8, 87, 1097, 1, 7],
//     [4, 3, 8, 93, 1169, 0, 3],
//     [4, 3, 8, 93, 1176, 0, 9],
//     [4, 3, 8, 100, 1326, 0, 5],
//     [4, 3, 8, 100, 1338, 0, 312],
//     [4, 3, 8, 100, 1345, 0, 77],
//     [4, 3, 8, 103, 1327, 0, 21],
//     [4, 3, 8, 110, 1987, 1, 3],
//     [4, 3, 8, 110, 2911, 1, 4],
//     [4, 3, 8, 117, 331, 1, 21],
//     [4, 3, 8, 117, 1924, 1, 10],
//     [4, 3, 8, 117, 2813, 1, 44],
//     [4, 3, 8, 150, 2081, 0, 35],
//     [4, 3, 8, 150, 2681, 0, 29],
//     [4, 3, 9, 132, 2231, 0, 1029],
//     [4, 3, 9, 156, 2665, 0, 311],
//     [4, 3, 9, 156, 2693, 0, 389],
//     [4, 3, 9, 160, 2740, 0, 62],
//     [4, 3, 10, 12, 352, 1, 8],
//     [4, 3, 10, 76, 2650, 0, 7],
//     [4, 3, 11, 88, 1170, 0, 116],
//     [4, 3, 11, 88, 1176, 0, 11],
//     [4, 3, 11, 89, 1193, 0, 55],
//     [4, 3, 11, 89, 1237, 0, 35],
//     [4, 3, 11, 96, 1236, 0, 93],
//     [4, 3, 11, 96, 1240, 0, 96],
//     [4, 3, 11, 96, 1274, 0, 18],
//     [4, 3, 11, 96, 1276, 0, 29],
//     [4, 3, 11, 105, 1445, 0, 30],
//     [4, 3, 11, 105, 1455, 0, 299],
//     [4, 3, 11, 105, 1464, 0, 23],
//     [4, 3, 11, 105, 2740, 0, 151],
//     [4, 3, 11, 109, 1508, 0, 345],
//     [4, 3, 11, 109, 1509, 0, 4],
//     [4, 3, 11, 109, 2439, 0, 7],
//     [4, 3, 11, 109, 2740, 0, 30],
//     [4, 3, 11, 123, 2071, 0, 4],
//     [4, 3, 11, 123, 2090, 0, 3],
//     [4, 3, 11, 124, 2096, 0, 6],
//     [4, 3, 11, 124, 2915, 0, 4],
//     [4, 3, 11, 149, 1424, 0, 13],
//     [4, 3, 11, 149, 1500, 0, 6],
//     [4, 3, 11, 149, 2437, 0, 68],
//     [4, 3, 11, 156, 2958, 0, 271],
//     [4, 3, 11, 162, 6, 1, 14],
//     [4, 3, 11, 162, 336, 1, 10],
//     [4, 3, 11, 162, 1931, 1, 15],
//     [4, 3, 11, 162, 1935, 1, 105],
//     [4, 3, 11, 162, 1955, 1, 3],
//     [4, 3, 11, 162, 1999, 1, 12],
//     [4, 3, 11, 162, 2002, 1, 7],
//     [4, 3, 11, 162, 2271, 1, 11],
//     [4, 3, 11, 162, 2274, 1, 5],
//     [4, 3, 11, 162, 2798, 1, 19],
//     [4, 3, 11, 162, 2828, 1, 26],
//     [4, 3, 11, 162, 2831, 1, 25],
//     [4, 4, 0, 133, 139, 0, 84],
//     [4, 4, 1, 13, 377, 0, 88],
//     [4, 4, 1, 13, 391, 0, 12],
//     [4, 4, 1, 13, 412, 0, 223],
//     [4, 4, 1, 13, 978, 0, 49],
//     [4, 4, 1, 13, 2234, 0, 96],
//     [4, 4, 1, 13, 2714, 0, 185],
//     [4, 4, 1, 14, 174, 0, 26],
//     [4, 4, 1, 14, 181, 0, 267],
//     [4, 4, 1, 14, 384, 0, 40],
//     [4, 4, 1, 14, 386, 0, 26],
//     [4, 4, 1, 14, 479, 0, 111],
//     [4, 4, 1, 19, 471, 0, 53],
//     [4, 4, 1, 19, 1946, 0, 6],
//     [4, 4, 1, 20, 440, 0, 115],
//     [4, 4, 1, 20, 467, 0, 60],
//     [4, 4, 1, 22, 457, 1, 74],
//     [4, 4, 2, 10, 293, 0, 71],
//     [4, 4, 2, 10, 555, 0, 39],
//     [4, 4, 2, 10, 2715, 0, 274],
//     [4, 4, 2, 10, 2950, 0, 23],
//     [4, 4, 2, 46, 437, 0, 95],
//     [4, 4, 2, 112, 310, 0, 18],
//     [4, 4, 2, 140, 2419, 0, 110],
//     [4, 4, 2, 140, 2420, 0, 235],
//     [4, 4, 2, 140, 2667, 0, 240],
//     [4, 4, 2, 140, 2713, 0, 224],
//     [4, 4, 3, 33, 795, 0, 17],
//     [4, 4, 3, 34, 2298, 0, 6],
//     [4, 4, 3, 35, 812, 0, 94],
//     [4, 4, 3, 35, 819, 0, 13],
//     [4, 4, 3, 37, 52, 0, 3],
//     [4, 4, 3, 37, 916, 0, 18],
//     [4, 4, 3, 38, 52, 0, 9],
//     [4, 4, 3, 38, 893, 0, 46],
//     [4, 4, 3, 38, 905, 0, 10],
//     [4, 4, 3, 38, 910, 0, 20],
//     [4, 4, 3, 38, 911, 0, 10],
//     [4, 4, 3, 39, 758, 0, 25],
//     [4, 4, 3, 39, 916, 0, 87],
//     [4, 4, 3, 39, 919, 0, 12],
//     [4, 4, 3, 39, 925, 0, 24],
//     [4, 4, 3, 39, 927, 0, 5],
//     [4, 4, 3, 40, 765, 0, 25],
//     [4, 4, 3, 41, 768, 0, 66],
//     [4, 4, 3, 41, 949, 0, 13],
//     [4, 4, 3, 41, 958, 0, 11],
//     [4, 4, 3, 42, 961, 0, 44],
//     [4, 4, 3, 43, 965, 0, 55],
//     [4, 4, 4, 53, 1734, 0, 15],
//     [4, 4, 4, 54, 268, 0, 3],
//     [4, 4, 4, 56, 43, 0, 21],
//     [4, 4, 4, 61, 2673, 0, 10],
//     [4, 4, 4, 66, 1901, 0, 38],
//     [4, 4, 4, 66, 2946, 0, 11],
//     [4, 4, 4, 70, 1106, 0, 10],
//     [4, 4, 4, 74, 2467, 0, 4],
//     [4, 4, 4, 118, 1867, 0, 35],
//     [4, 4, 5, 1, 1569, 0, 4],
//     [4, 4, 5, 1, 1570, 0, 10],
//     [4, 4, 5, 1, 2910, 0, 6],
//     [4, 4, 5, 4, 78, 0, 12],
//     [4, 4, 5, 4, 81, 0, 13],
//     [4, 4, 5, 4, 158, 0, 55],
//     [4, 4, 5, 7, 2985, 0, 56],
//     [4, 4, 5, 7, 2991, 0, 10],
//     [4, 4, 5, 126, 260, 0, 12],
//     [4, 4, 5, 128, 2395, 0, 15],
//     [4, 4, 5, 128, 2401, 0, 29],
//     [4, 4, 5, 131, 1825, 0, 20],
//     [4, 4, 5, 134, 2283, 0, 15],
//     [4, 4, 5, 134, 2325, 0, 5],
//     [4, 4, 5, 136, 2266, 0, 13],
//     [4, 4, 5, 136, 2282, 0, 10],
//     [4, 4, 5, 142, 1703, 0, 57],
//     [4, 4, 5, 142, 1704, 0, 27],
//     [4, 4, 5, 143, 1703, 0, 6],
//     [4, 4, 5, 144, 2142, 0, 6],
//     [4, 4, 6, 31, 1758, 0, 171],
//     [4, 4, 6, 31, 1808, 0, 8],
//     [4, 4, 6, 32, 29, 0, 7],
//     [4, 4, 6, 32, 64, 0, 15],
//     [4, 4, 6, 98, 1482, 0, 16],
//     [4, 4, 6, 101, 59, 0, 248],
//     [4, 4, 6, 106, 2773, 0, 6],
//     [4, 4, 6, 108, 32, 0, 28],
//     [4, 4, 6, 113, 737, 0, 6],
//     [4, 4, 6, 113, 895, 0, 7],
//     [4, 4, 6, 113, 1577, 0, 8],
//     [4, 4, 6, 113, 2117, 0, 14],
//     [4, 4, 6, 113, 2892, 0, 2],
//     [4, 4, 6, 113, 2893, 0, 9],
//     [4, 4, 6, 114, 1594, 0, 10],
//     [4, 4, 6, 116, 1404, 0, 14],
//     [4, 4, 6, 116, 1428, 0, 6],
//     [4, 4, 6, 125, 2075, 0, 4],
//     [4, 4, 6, 125, 2108, 0, 6],
//     [4, 4, 6, 129, 2645, 0, 11],
//     [4, 4, 6, 129, 2655, 0, 5],
//     [4, 4, 6, 135, 2178, 0, 12],
//     [4, 4, 6, 141, 1220, 0, 19],
//     [4, 4, 6, 141, 1221, 0, 8],
//     [4, 4, 6, 155, 2340, 0, 102],
//     [4, 4, 6, 167, 1019, 0, 69],
//     [4, 4, 6, 167, 1021, 0, 8],
//     [4, 4, 6, 167, 2467, 0, 10],
//     [4, 4, 6, 167, 2469, 0, 4],
//     [4, 4, 6, 167, 2487, 0, 16],
//     [4, 4, 8, 26, 1365, 1, 7],
//     [4, 4, 8, 26, 2157, 1, 9],
//     [4, 4, 8, 44, 732, 1, 9],
//     [4, 4, 8, 87, 228, 1, 7],
//     [4, 4, 8, 87, 236, 1, 13],
//     [4, 4, 8, 93, 1201, 0, 10],
//     [4, 4, 8, 94, 1227, 0, 9],
//     [4, 4, 8, 97, 1146, 0, 11],
//     [4, 4, 8, 99, 1333, 0, 60],
//     [4, 4, 8, 99, 2361, 0, 27],
//     [4, 4, 8, 100, 1082, 0, 5],
//     [4, 4, 8, 100, 1338, 0, 271],
//     [4, 4, 8, 100, 1345, 0, 75],
//     [4, 4, 8, 100, 1372, 0, 5],
//     [4, 4, 8, 103, 1326, 0, 31],
//     [4, 4, 8, 103, 1327, 0, 29],
//     [4, 4, 8, 107, 2339, 0, 14],
//     [4, 4, 8, 110, 1976, 1, 11],
//     [4, 4, 8, 110, 1986, 1, 30],
//     [4, 4, 8, 111, 1557, 1, 20],
//     [4, 4, 8, 117, 331, 1, 17],
//     [4, 4, 8, 151, 2533, 0, 7],
//     [4, 4, 8, 164, 1976, 1, 10],
//     [4, 4, 9, 132, 2231, 0, 1100],
//     [4, 4, 9, 156, 691, 0, 10],
//     [4, 4, 9, 156, 1110, 0, 8],
//     [4, 4, 9, 156, 2669, 0, 228],
//     [4, 4, 9, 156, 3013, 0, 169],
//     [4, 4, 9, 156, 3014, 0, 187],
//     [4, 4, 9, 160, 2740, 0, 75],
//     [4, 4, 9, 160, 2742, 0, 70],
//     [4, 4, 10, 12, 352, 1, 28],
//     [4, 4, 10, 77, 2650, 1, 5],
//     [4, 4, 11, 89, 528, 0, 26],
//     [4, 4, 11, 89, 1122, 0, 4],
//     [4, 4, 11, 89, 1176, 0, 30],
//     [4, 4, 11, 89, 1245, 0, 9],
//     [4, 4, 11, 89, 1392, 0, 9],
//     [4, 4, 11, 89, 1394, 0, 11],
//     [4, 4, 11, 89, 1400, 0, 354],
//     [4, 4, 11, 89, 2444, 0, 10],
//     [4, 4, 11, 96, 1236, 0, 35],
//     [4, 4, 11, 96, 1240, 0, 95],
//     [4, 4, 11, 96, 2915, 0, 8],
//     [4, 4, 11, 105, 1455, 0, 222],
//     [4, 4, 11, 105, 2740, 0, 88],
//     [4, 4, 11, 109, 1171, 0, 15],
//     [4, 4, 11, 109, 1507, 0, 14],
//     [4, 4, 11, 109, 1508, 0, 653],
//     [4, 4, 11, 109, 1509, 0, 4],
//     [4, 4, 11, 109, 2909, 0, 3],
//     [4, 4, 11, 123, 52, 0, 3],
//     [4, 4, 11, 123, 2077, 0, 34],
//     [4, 4, 11, 123, 2087, 0, 10],
//     [4, 4, 11, 123, 2089, 0, 4],
//     [4, 4, 11, 123, 2094, 0, 12],
//     [4, 4, 11, 123, 2112, 0, 10],
//     [4, 4, 11, 123, 2910, 0, 4],
//     [4, 4, 11, 124, 1418, 0, 7],
//     [4, 4, 11, 124, 1507, 0, 17],
//     [4, 4, 11, 124, 2076, 0, 35],
//     [4, 4, 11, 124, 2110, 0, 6],
//     [4, 4, 11, 124, 2909, 0, 33],
//     [4, 4, 11, 124, 2910, 0, 33],
//     [4, 4, 11, 124, 2915, 0, 56],
//     [4, 4, 11, 162, 5, 1, 30],
//     [4, 4, 11, 162, 336, 1, 12],
//     [4, 4, 11, 162, 1934, 1, 18],
//     [4, 4, 11, 162, 1935, 1, 94],
//     [4, 4, 11, 162, 1955, 1, 20],
//     [4, 4, 11, 162, 1961, 1, 10],
//     [4, 4, 11, 162, 1969, 1, 8],
//     [4, 4, 11, 162, 1979, 1, 13],
//     [4, 4, 11, 162, 2428, 1, 10],
//     [4, 4, 11, 162, 2797, 1, 31],
//     [4, 4, 11, 162, 2798, 1, 16],
//     [4, 4, 11, 162, 2806, 1, 11],
//     [4, 4, 11, 162, 2811, 1, 40],
//     [4, 4, 11, 162, 2816, 1, 10],
//     [4, 4, 11, 162, 2817, 1, 15],
//     [4, 4, 11, 162, 2826, 1, 4],
//     [4, 4, 11, 162, 2828, 1, 22],
//     [4, 4, 11, 162, 2831, 1, 44],
//     [4, 4, 11, 162, 2848, 1, 25],
//     [4, 4, 11, 162, 2909, 1, 3],
//     [8, 0, 4, 84, 2206, 0, 3],
//     [8, 1, 0, 9, 12, 0, 13],
//     [8, 1, 0, 9, 138, 0, 44],
//     [8, 1, 0, 133, 123, 0, 12],
//     [8, 1, 0, 133, 129, 0, 17],
//     [8, 1, 1, 13, 396, 0, 8],
//     [8, 1, 1, 13, 636, 0, 24],
//     [8, 1, 1, 14, 325, 0, 39],
//     [8, 1, 1, 14, 386, 0, 159],
//     [8, 1, 1, 14, 478, 0, 31],
//     [8, 1, 1, 15, 399, 0, 7],
//     [8, 1, 1, 16, 168, 1, 3],
//     [8, 1, 1, 16, 396, 1, 27],
//     [8, 1, 1, 19, 295, 0, 11],
//     [8, 1, 1, 19, 426, 0, 25],
//     [8, 1, 1, 20, 440, 0, 65],
//     [8, 1, 1, 20, 463, 0, 23],
//     [8, 1, 1, 22, 168, 1, 23],
//     [8, 1, 2, 10, 193, 0, 153],
//     [8, 1, 2, 10, 315, 0, 9],
//     [8, 1, 2, 10, 341, 0, 15],
//     [8, 1, 2, 10, 485, 0, 110],
//     [8, 1, 2, 10, 555, 0, 172],
//     [8, 1, 2, 140, 301, 0, 50],
//     [8, 1, 2, 140, 322, 0, 75],
//     [8, 1, 2, 152, 1402, 0, 125],
//     [8, 1, 3, 34, 800, 0, 6],
//     [8, 1, 3, 35, 812, 0, 40],
//     [8, 1, 3, 36, 823, 0, 9],
//     [8, 1, 3, 36, 838, 0, 8],
//     [8, 1, 3, 37, 750, 0, 5],
//     [8, 1, 3, 37, 853, 0, 17],
//     [8, 1, 3, 37, 864, 0, 9],
//     [8, 1, 3, 38, 893, 0, 15],
//     [8, 1, 3, 40, 940, 0, 26],
//     [8, 1, 3, 41, 947, 0, 34],
//     [8, 1, 3, 41, 949, 0, 143],
//     [8, 1, 3, 42, 961, 0, 55],
//     [8, 1, 3, 43, 965, 0, 34],
//     [8, 1, 3, 86, 2372, 0, 35],
//     [8, 1, 4, 57, 532, 0, 4],
//     [8, 1, 4, 57, 1439, 0, 4],
//     [8, 1, 4, 65, 46, 0, 5],
//     [8, 1, 4, 66, 1908, 0, 15],
//     [8, 1, 4, 67, 510, 0, 6],
//     [8, 1, 4, 72, 1710, 0, 15],
//     [8, 1, 4, 74, 2435, 0, 6],
//     [8, 1, 4, 83, 257, 0, 8],
//     [8, 1, 4, 83, 2207, 0, 5],
//     [8, 1, 4, 106, 1694, 0, 131],
//     [8, 1, 5, 2, 1519, 0, 19],
//     [8, 1, 5, 4, 75, 0, 110],
//     [8, 1, 5, 4, 85, 0, 63],
//     [8, 1, 5, 7, 1553, 0, 258],
//     [8, 1, 5, 7, 2855, 0, 10],
//     [8, 1, 5, 7, 2925, 0, 173],
//     [8, 1, 5, 7, 2985, 0, 3074],
//     [8, 1, 5, 7, 2989, 0, 33],
//     [8, 1, 5, 7, 2991, 0, 148],
//     [8, 1, 5, 126, 1639, 0, 21],
//     [8, 1, 5, 128, 1028, 0, 6],
//     [8, 1, 5, 128, 1032, 0, 10],
//     [8, 1, 5, 128, 2389, 0, 3],
//     [8, 1, 5, 128, 2395, 0, 46],
//     [8, 1, 5, 128, 2401, 0, 18],
//     [8, 1, 5, 134, 2283, 0, 71],
//     [8, 1, 5, 142, 1703, 0, 199],
//     [8, 1, 5, 144, 2180, 0, 5],
//     [8, 1, 5, 144, 2411, 0, 14],
//     [8, 1, 5, 146, 2409, 0, 101],
//     [8, 1, 6, 31, 612, 0, 19],
//     [8, 1, 6, 31, 1727, 0, 7],
//     [8, 1, 6, 31, 1735, 0, 4],
//     [8, 1, 6, 98, 1148, 0, 25],
//     [8, 1, 6, 106, 2773, 0, 8],
//     [8, 1, 6, 108, 270, 0, 11],
//     [8, 1, 6, 108, 1429, 0, 10],
//     [8, 1, 6, 116, 1429, 0, 33],
//     [8, 1, 6, 116, 1613, 0, 6],
//     [8, 1, 6, 116, 1658, 0, 7],
//     [8, 1, 6, 116, 1683, 0, 3],
//     [8, 1, 6, 116, 2620, 0, 7],
//     [8, 1, 6, 129, 531, 0, 4],
//     [8, 1, 6, 141, 270, 0, 24],
//     [8, 1, 6, 141, 2560, 0, 7],
//     [8, 1, 6, 155, 1313, 0, 5],
//     [8, 1, 6, 155, 2518, 0, 10],
//     [8, 1, 6, 155, 2620, 0, 13],
//     [8, 1, 6, 155, 2671, 0, 5],
//     [8, 1, 6, 167, 2452, 0, 7],
//     [8, 1, 6, 167, 2497, 0, 25],
//     [8, 1, 6, 167, 2614, 0, 66],
//     [8, 1, 6, 167, 2620, 0, 4],
//     [8, 1, 8, 87, 236, 1, 17],
//     [8, 1, 8, 97, 1133, 0, 5],
//     [8, 1, 8, 100, 1338, 0, 230],
//     [8, 1, 8, 100, 1345, 0, 8],
//     [8, 1, 8, 103, 1326, 0, 73],
//     [8, 1, 8, 103, 1327, 0, 56],
//     [8, 1, 8, 109, 1508, 0, 3],
//     [8, 1, 8, 110, 2910, 1, 7],
//     [8, 1, 8, 117, 419, 1, 14],
//     [8, 1, 8, 117, 736, 1, 6],
//     [8, 1, 8, 117, 1841, 1, 11],
//     [8, 1, 8, 117, 2171, 1, 17],
//     [8, 1, 8, 117, 2228, 1, 20],
//     [8, 1, 8, 150, 2525, 0, 16],
//     [8, 1, 8, 164, 2083, 1, 6],
//     [8, 1, 8, 164, 2909, 1, 4],
//     [8, 1, 8, 164, 2910, 1, 11],
//     [8, 1, 9, 156, 2665, 0, 207],
//     [8, 1, 9, 156, 3015, 0, 292],
//     [8, 1, 9, 160, 2740, 0, 79],
//     [8, 1, 10, 77, 2650, 1, 6],
//     [8, 1, 11, 96, 1176, 0, 19],
//     [8, 1, 11, 96, 1235, 0, 58],
//     [8, 1, 11, 96, 1240, 0, 81],
//     [8, 1, 11, 105, 1455, 0, 82],
//     [8, 1, 11, 109, 1508, 0, 400],
//     [8, 1, 11, 160, 2740, 0, 7],
//     [8, 1, 11, 162, 1912, 1, 31],
//     [8, 1, 11, 162, 1931, 1, 13],
//     [8, 1, 11, 162, 1934, 1, 10],
//     [8, 1, 11, 162, 1935, 1, 38],
//     [8, 1, 11, 162, 1936, 1, 45],
//     [8, 1, 11, 162, 1951, 1, 20],
//     [8, 1, 11, 162, 1958, 1, 20],
//     [8, 1, 11, 162, 1960, 1, 25],
//     [8, 1, 11, 162, 1967, 1, 17],
//     [8, 1, 11, 162, 1969, 1, 15],
//     [8, 1, 11, 162, 1981, 1, 5],
//     [8, 1, 11, 162, 2386, 1, 14],
//     [8, 1, 11, 162, 2758, 1, 21],
//     [8, 1, 11, 162, 2798, 1, 75],
//     [8, 1, 11, 162, 2810, 1, 13],
//     [8, 1, 11, 162, 2831, 1, 10],
//     [8, 2, 0, 133, 123, 0, 74],
//     [8, 2, 0, 133, 129, 0, 44],
//     [8, 2, 1, 13, 636, 0, 128],
//     [8, 2, 1, 14, 325, 0, 63],
//     [8, 2, 1, 14, 332, 0, 52],
//     [8, 2, 1, 14, 386, 0, 73],
//     [8, 2, 1, 16, 197, 1, 21],
//     [8, 2, 1, 16, 396, 1, 42],
//     [8, 2, 1, 16, 492, 1, 11],
//     [8, 2, 1, 19, 426, 0, 10],
//     [8, 2, 1, 19, 485, 0, 22],
//     [8, 2, 1, 19, 2232, 0, 90],
//     [8, 2, 1, 20, 440, 0, 80],
//     [8, 2, 1, 20, 498, 0, 40],
//     [8, 2, 2, 10, 193, 0, 115],
//     [8, 2, 2, 10, 301, 0, 15],
//     [8, 2, 2, 10, 341, 0, 61],
//     [8, 2, 2, 10, 555, 0, 155],
//     [8, 2, 2, 47, 306, 0, 23],
//     [8, 2, 2, 140, 301, 0, 49],
//     [8, 2, 2, 152, 1402, 0, 165],
//     [8, 2, 3, 34, 800, 0, 66],
//     [8, 2, 3, 35, 812, 0, 95],
//     [8, 2, 3, 36, 846, 0, 4],
//     [8, 2, 3, 37, 864, 0, 22],
//     [8, 2, 3, 37, 865, 0, 9],
//     [8, 2, 3, 38, 893, 0, 8],
//     [8, 2, 3, 39, 916, 0, 9],
//     [8, 2, 3, 41, 947, 0, 49],
//     [8, 2, 3, 41, 949, 0, 94],
//     [8, 2, 3, 42, 961, 0, 25],
//     [8, 2, 3, 43, 965, 0, 91],
//     [8, 2, 3, 86, 2372, 0, 54],
//     [8, 2, 4, 54, 270, 0, 3],
//     [8, 2, 4, 57, 1698, 0, 5],
//     [8, 2, 4, 66, 1899, 0, 12],
//     [8, 2, 4, 72, 646, 0, 8],
//     [8, 2, 4, 84, 257, 0, 5],
//     [8, 2, 5, 1, 1566, 0, 33],
//     [8, 2, 5, 3, 2985, 0, 9],
//     [8, 2, 5, 4, 2985, 0, 62],
//     [8, 2, 5, 4, 2991, 0, 2],
//     [8, 2, 5, 7, 2925, 0, 274],
//     [8, 2, 5, 7, 2930, 1, 21],
//     [8, 2, 5, 7, 2985, 0, 2765],
//     [8, 2, 5, 7, 2989, 0, 67],
//     [8, 2, 5, 7, 2991, 0, 193],
//     [8, 2, 5, 7, 2994, 0, 6],
//     [8, 2, 5, 126, 542, 0, 95],
//     [8, 2, 5, 128, 1032, 0, 6],
//     [8, 2, 5, 128, 2389, 0, 5],
//     [8, 2, 5, 128, 2395, 0, 22],
//     [8, 2, 5, 134, 1818, 0, 11],
//     [8, 2, 5, 134, 2283, 0, 54],
//     [8, 2, 5, 142, 1703, 0, 147],
//     [8, 2, 5, 142, 2294, 0, 7],
//     [8, 2, 5, 146, 2409, 0, 181],
//     [8, 2, 6, 98, 1148, 0, 13],
//     [8, 2, 6, 101, 1087, 0, 29],
//     [8, 2, 6, 106, 97, 0, 8],
//     [8, 2, 6, 106, 1429, 0, 9],
//     [8, 2, 6, 106, 1690, 0, 10],
//     [8, 2, 6, 106, 2773, 0, 25],
//     [8, 2, 6, 116, 270, 0, 18],
//     [8, 2, 6, 116, 283, 0, 5],
//     [8, 2, 6, 116, 1688, 0, 3],
//     [8, 2, 6, 116, 2545, 0, 4],
//     [8, 2, 6, 116, 2956, 0, 4],
//     [8, 2, 6, 129, 2629, 0, 15],
//     [8, 2, 6, 141, 2069, 0, 30],
//     [8, 2, 6, 155, 1306, 0, 7],
//     [8, 2, 6, 155, 2195, 0, 8],
//     [8, 2, 6, 155, 2516, 0, 32],
//     [8, 2, 6, 155, 2570, 0, 6],
//     [8, 2, 6, 155, 2597, 0, 34],
//     [8, 2, 6, 155, 2620, 0, 9],
//     [8, 2, 6, 155, 2873, 0, 12],
//     [8, 2, 6, 155, 2874, 0, 29],
//     [8, 2, 6, 155, 2875, 0, 21],
//     [8, 2, 6, 167, 653, 0, 5],
//     [8, 2, 6, 167, 1879, 0, 10],
//     [8, 2, 6, 167, 2474, 0, 71],
//     [8, 2, 6, 167, 2478, 0, 60],
//     [8, 2, 6, 167, 2480, 0, 71],
//     [8, 2, 6, 167, 2571, 0, 7],
//     [8, 2, 6, 167, 2591, 0, 35],
//     [8, 2, 8, 97, 1265, 0, 2],
//     [8, 2, 8, 100, 1327, 0, 5],
//     [8, 2, 8, 100, 1338, 0, 307],
//     [8, 2, 8, 100, 1345, 0, 8],
//     [8, 2, 8, 100, 1380, 0, 7],
//     [8, 2, 8, 103, 1326, 0, 27],
//     [8, 2, 8, 103, 1327, 0, 40],
//     [8, 2, 8, 103, 1382, 0, 6],
//     [8, 2, 8, 117, 419, 1, 13],
//     [8, 2, 8, 117, 2171, 1, 12],
//     [8, 2, 8, 150, 2524, 0, 9],
//     [8, 2, 8, 150, 2525, 0, 12],
//     [8, 2, 8, 164, 1530, 1, 5],
//     [8, 2, 8, 164, 1986, 1, 5],
//     [8, 2, 8, 164, 2025, 1, 8],
//     [8, 2, 8, 164, 2030, 1, 15],
//     [8, 2, 8, 164, 2909, 1, 16],
//     [8, 2, 9, 156, 2255, 0, 10],
//     [8, 2, 9, 156, 2665, 0, 299],
//     [8, 2, 9, 156, 2694, 0, 257],
//     [8, 2, 9, 160, 2653, 0, 20],
//     [8, 2, 9, 160, 2740, 0, 30],
//     [8, 2, 11, 88, 1201, 0, 12],
//     [8, 2, 11, 96, 1195, 0, 20],
//     [8, 2, 11, 96, 1235, 0, 44],
//     [8, 2, 11, 96, 1236, 0, 23],
//     [8, 2, 11, 96, 1240, 0, 82],
//     [8, 2, 11, 105, 1455, 0, 78],
//     [8, 2, 11, 109, 1508, 0, 302],
//     [8, 2, 11, 149, 1197, 0, 28],
//     [8, 2, 11, 162, 1934, 1, 18],
//     [8, 2, 11, 162, 1935, 1, 49],
//     [8, 2, 11, 162, 1945, 1, 25],
//     [8, 2, 11, 162, 1960, 1, 7],
//     [8, 2, 11, 162, 1969, 1, 13],
//     [8, 2, 11, 162, 2798, 1, 54],
//     [8, 2, 11, 162, 2816, 1, 16],
//     [8, 3, 0, 9, 12, 0, 69],
//     [8, 3, 0, 9, 1956, 0, 22],
//     [8, 3, 0, 133, 130, 0, 75],
//     [8, 3, 0, 133, 637, 0, 162],
//     [8, 3, 1, 13, 1057, 0, 15],
//     [8, 3, 1, 14, 325, 0, 24],
//     [8, 3, 1, 14, 386, 0, 256],
//     [8, 3, 1, 14, 478, 0, 24],
//     [8, 3, 1, 14, 2611, 0, 92],
//     [8, 3, 1, 15, 399, 0, 12],
//     [8, 3, 1, 16, 197, 1, 59],
//     [8, 3, 1, 19, 426, 0, 46],
//     [8, 3, 1, 20, 498, 0, 27],
//     [8, 3, 1, 21, 455, 0, 13],
//     [8, 3, 1, 22, 168, 1, 84],
//     [8, 3, 2, 10, 193, 0, 80],
//     [8, 3, 2, 10, 301, 0, 27],
//     [8, 3, 2, 10, 339, 0, 22],
//     [8, 3, 2, 10, 343, 0, 43],
//     [8, 3, 2, 10, 555, 0, 71],
//     [8, 3, 2, 47, 306, 0, 9],
//     [8, 3, 2, 140, 301, 0, 87],
//     [8, 3, 2, 152, 1402, 0, 115],
//     [8, 3, 3, 33, 795, 0, 36],
//     [8, 3, 3, 35, 812, 0, 176],
//     [8, 3, 3, 37, 853, 0, 33],
//     [8, 3, 3, 37, 856, 0, 3],
//     [8, 3, 3, 38, 893, 0, 41],
//     [8, 3, 3, 38, 911, 0, 4],
//     [8, 3, 3, 39, 916, 0, 24],
//     [8, 3, 3, 39, 928, 0, 33],
//     [8, 3, 3, 39, 935, 0, 27],
//     [8, 3, 3, 41, 947, 0, 60],
//     [8, 3, 3, 41, 949, 0, 78],
//     [8, 3, 3, 42, 961, 0, 57],
//     [8, 3, 3, 43, 965, 0, 50],
//     [8, 3, 4, 56, 638, 0, 4],
//     [8, 3, 4, 56, 2775, 0, 87],
//     [8, 3, 4, 57, 506, 0, 10],
//     [8, 3, 4, 72, 113, 0, 6],
//     [8, 3, 5, 1, 1565, 0, 9],
//     [8, 3, 5, 1, 2910, 0, 4],
//     [8, 3, 5, 2, 1519, 0, 11],
//     [8, 3, 5, 3, 1634, 0, 5],
//     [8, 3, 5, 4, 85, 0, 11],
//     [8, 3, 5, 4, 2985, 0, 84],
//     [8, 3, 5, 4, 2991, 0, 7],
//     [8, 3, 5, 7, 2865, 1, 17],
//     [8, 3, 5, 7, 2925, 0, 140],
//     [8, 3, 5, 7, 2985, 0, 2453],
//     [8, 3, 5, 7, 2989, 0, 20],
//     [8, 3, 5, 7, 2991, 0, 201],
//     [8, 3, 5, 127, 1040, 0, 10],
//     [8, 3, 5, 128, 996, 0, 5],
//     [8, 3, 5, 128, 1033, 0, 10],
//     [8, 3, 5, 128, 2395, 0, 42],
//     [8, 3, 5, 134, 2283, 0, 95],
//     [8, 3, 5, 134, 2284, 0, 10],
//     [8, 3, 5, 134, 2287, 0, 15],
//     [8, 3, 5, 142, 1703, 0, 141],
//     [8, 3, 5, 146, 2409, 0, 116],
//     [8, 3, 6, 91, 1142, 0, 6],
//     [8, 3, 6, 98, 1150, 0, 8],
//     [8, 3, 6, 98, 1246, 0, 10],
//     [8, 3, 6, 106, 2767, 0, 13],
//     [8, 3, 6, 108, 1427, 0, 8],
//     [8, 3, 6, 113, 1577, 0, 4],
//     [8, 3, 6, 113, 2899, 0, 3],
//     [8, 3, 6, 135, 1773, 0, 23],
//     [8, 3, 6, 155, 67, 0, 8],
//     [8, 3, 6, 155, 274, 0, 8],
//     [8, 3, 6, 155, 2690, 0, 8],
//     [8, 3, 6, 167, 1619, 0, 21],
//     [8, 3, 6, 167, 2484, 0, 41],
//     [8, 3, 8, 87, 203, 1, 6],
//     [8, 3, 8, 87, 236, 1, 3],
//     [8, 3, 8, 87, 897, 1, 4],
//     [8, 3, 8, 97, 1259, 0, 5],
//     [8, 3, 8, 100, 1338, 0, 310],
//     [8, 3, 8, 100, 1345, 0, 28],
//     [8, 3, 8, 100, 1383, 0, 6],
//     [8, 3, 8, 103, 1326, 0, 29],
//     [8, 3, 8, 103, 1327, 0, 17],
//     [8, 3, 8, 110, 1609, 1, 3],
//     [8, 3, 8, 117, 419, 1, 39],
//     [8, 3, 8, 117, 790, 1, 15],
//     [8, 3, 8, 151, 2604, 0, 10],
//     [8, 3, 9, 156, 1025, 0, 349],
//     [8, 3, 9, 156, 2665, 0, 300],
//     [8, 3, 9, 160, 2740, 0, 70],
//     [8, 3, 10, 12, 353, 1, 6],
//     [8, 3, 11, 88, 1169, 0, 23],
//     [8, 3, 11, 96, 1202, 0, 9],
//     [8, 3, 11, 96, 1235, 0, 51],
//     [8, 3, 11, 96, 1236, 0, 21],
//     [8, 3, 11, 96, 1240, 0, 105],
//     [8, 3, 11, 105, 1451, 0, 27],
//     [8, 3, 11, 105, 1455, 0, 97],
//     [8, 3, 11, 109, 1508, 0, 249],
//     [8, 3, 11, 149, 2095, 0, 20],
//     [8, 3, 11, 160, 2740, 0, 17],
//     [8, 3, 11, 162, 1935, 1, 26],
//     [8, 3, 11, 162, 1942, 1, 19],
//     [8, 3, 11, 162, 1958, 1, 20],
//     [8, 3, 11, 162, 1960, 1, 32],
//     [8, 3, 11, 162, 1981, 1, 33],
//     [8, 3, 11, 162, 2798, 1, 19],
//     [8, 3, 11, 162, 2910, 1, 15],
//     [8, 4, 0, 133, 123, 0, 10],
//     [8, 4, 0, 133, 129, 0, 49],
//     [8, 4, 0, 133, 2662, 0, 20],
//     [8, 4, 1, 13, 326, 0, 51],
//     [8, 4, 1, 13, 328, 0, 10],
//     [8, 4, 1, 13, 396, 0, 105],
//     [8, 4, 1, 13, 636, 0, 30],
//     [8, 4, 1, 16, 396, 1, 90],
//     [8, 4, 1, 16, 403, 1, 5],
//     [8, 4, 1, 16, 492, 1, 12],
//     [8, 4, 1, 19, 70, 0, 19],
//     [8, 4, 1, 19, 426, 0, 68],
//     [8, 4, 1, 20, 440, 0, 85],
//     [8, 4, 1, 21, 299, 0, 52],
//     [8, 4, 1, 21, 455, 0, 11],
//     [8, 4, 2, 10, 193, 0, 159],
//     [8, 4, 2, 10, 301, 0, 59],
//     [8, 4, 2, 10, 345, 0, 60],
//     [8, 4, 2, 10, 485, 0, 31],
//     [8, 4, 2, 10, 555, 0, 73],
//     [8, 4, 2, 10, 2849, 0, 7],
//     [8, 4, 2, 140, 1402, 0, 5],
//     [8, 4, 2, 152, 301, 0, 30],
//     [8, 4, 2, 152, 1402, 0, 88],
//     [8, 4, 3, 35, 812, 0, 197],
//     [8, 4, 3, 38, 893, 0, 74],
//     [8, 4, 3, 39, 759, 0, 7],
//     [8, 4, 3, 39, 788, 0, 6],
//     [8, 4, 3, 39, 916, 0, 92],
//     [8, 4, 3, 39, 922, 0, 9],
//     [8, 4, 3, 39, 935, 0, 9],
//     [8, 4, 3, 41, 947, 0, 63],
//     [8, 4, 3, 41, 949, 0, 109],
//     [8, 4, 3, 41, 955, 0, 10],
//     [8, 4, 3, 42, 961, 0, 35],
//     [8, 4, 3, 43, 965, 0, 75],
//     [8, 4, 4, 65, 50, 0, 13],
//     [8, 4, 4, 67, 516, 0, 22],
//     [8, 4, 4, 72, 633, 0, 5],
//     [8, 4, 5, 1, 1565, 0, 11],
//     [8, 4, 5, 1, 2985, 0, 24],
//     [8, 4, 5, 2, 2985, 0, 8],
//     [8, 4, 5, 3, 1030, 0, 20],
//     [8, 4, 5, 4, 84, 0, 108],
//     [8, 4, 5, 4, 157, 0, 358],
//     [8, 4, 5, 4, 2984, 0, 7],
//     [8, 4, 5, 4, 2985, 0, 23],
//     [8, 4, 5, 4, 2991, 0, 6],
//     [8, 4, 5, 7, 2925, 0, 158],
//     [8, 4, 5, 7, 2930, 1, 21],
//     [8, 4, 5, 7, 2981, 0, 10],
//     [8, 4, 5, 7, 2985, 0, 2523],
//     [8, 4, 5, 7, 2989, 0, 39],
//     [8, 4, 5, 7, 2991, 0, 169],
//     [8, 4, 5, 7, 2992, 1, 40],
//     [8, 4, 5, 128, 533, 0, 16],
//     [8, 4, 5, 128, 1032, 0, 18],
//     [8, 4, 5, 128, 2138, 0, 20],
//     [8, 4, 5, 128, 2389, 0, 7],
//     [8, 4, 5, 128, 2391, 0, 8],
//     [8, 4, 5, 128, 2395, 0, 61],
//     [8, 4, 5, 128, 2396, 0, 18],
//     [8, 4, 5, 128, 2401, 0, 19],
//     [8, 4, 5, 131, 1824, 0, 21],
//     [8, 4, 5, 134, 2283, 0, 50],
//     [8, 4, 5, 142, 1703, 0, 294],
//     [8, 4, 5, 144, 2180, 0, 10],
//     [8, 4, 5, 144, 2411, 0, 7],
//     [8, 4, 5, 146, 2409, 0, 109],
//     [8, 4, 6, 30, 2560, 0, 6],
//     [8, 4, 6, 31, 1736, 0, 16],
//     [8, 4, 6, 98, 1470, 0, 34],
//     [8, 4, 6, 101, 3006, 0, 5],
//     [8, 4, 6, 106, 2767, 0, 5],
//     [8, 4, 6, 108, 1403, 0, 10],
//     [8, 4, 6, 108, 2335, 0, 15],
//     [8, 4, 6, 116, 1429, 0, 25],
//     [8, 4, 6, 116, 2620, 0, 11],
//     [8, 4, 6, 135, 1730, 0, 40],
//     [8, 4, 6, 135, 1794, 0, 31],
//     [8, 4, 6, 135, 2279, 0, 28],
//     [8, 4, 6, 155, 2346, 0, 60],
//     [8, 4, 6, 167, 2469, 0, 10],
//     [8, 4, 6, 167, 2513, 0, 13],
//     [8, 4, 8, 44, 729, 1, 8],
//     [8, 4, 8, 94, 1227, 0, 4],
//     [8, 4, 8, 100, 1338, 0, 288],
//     [8, 4, 8, 100, 1345, 0, 9],
//     [8, 4, 8, 100, 1375, 0, 6],
//     [8, 4, 8, 100, 1376, 0, 5],
//     [8, 4, 8, 103, 1319, 0, 11],
//     [8, 4, 8, 103, 1326, 0, 49],
//     [8, 4, 8, 103, 1327, 0, 20],
//     [8, 4, 8, 103, 1373, 0, 4],
//     [8, 4, 8, 110, 1532, 1, 7],
//     [8, 4, 8, 117, 419, 1, 5],
//     [8, 4, 9, 156, 1432, 0, 7],
//     [8, 4, 9, 156, 2665, 0, 571],
//     [8, 4, 9, 160, 2740, 0, 82],
//     [8, 4, 10, 12, 352, 1, 4],
//     [8, 4, 10, 77, 2650, 1, 7],
//     [8, 4, 11, 88, 1169, 0, 7],
//     [8, 4, 11, 89, 1169, 0, 48],
//     [8, 4, 11, 89, 1206, 0, 6],
//     [8, 4, 11, 89, 1235, 0, 16],
//     [8, 4, 11, 96, 1169, 0, 11],
//     [8, 4, 11, 96, 1235, 0, 43],
//     [8, 4, 11, 96, 1236, 0, 7],
//     [8, 4, 11, 96, 1240, 0, 78],
//     [8, 4, 11, 105, 1011, 0, 193],
//     [8, 4, 11, 105, 1455, 0, 108],
//     [8, 4, 11, 109, 1508, 0, 214],
//     [8, 4, 11, 123, 2090, 0, 18],
//     [8, 4, 11, 123, 2910, 0, 5],
//     [8, 4, 11, 124, 2092, 0, 5],
//     [8, 4, 11, 149, 2415, 0, 90],
//     [8, 4, 11, 162, 415, 1, 36],
//     [8, 4, 11, 162, 1539, 1, 9],
//     [8, 4, 11, 162, 1540, 1, 21],
//     [8, 4, 11, 162, 1548, 1, 5],
//     [8, 4, 11, 162, 1549, 1, 23],
//     [8, 4, 11, 162, 1930, 1, 23],
//     [8, 4, 11, 162, 1931, 1, 11],
//     [8, 4, 11, 162, 1935, 1, 13],
//     [8, 4, 11, 162, 1958, 1, 20],
//     [8, 4, 11, 162, 1960, 1, 30],
//     [8, 4, 11, 162, 1969, 1, 7],
//     [8, 4, 11, 162, 1982, 1, 20],
//     [8, 4, 11, 162, 2003, 1, 10],
//     [8, 4, 11, 162, 2798, 1, 44],
//     [8, 4, 11, 162, 2818, 1, 10],
//     [8, 4, 11, 162, 2831, 1, 17],
//     [8, 4, 11, 162, 2848, 1, 9],
//     [8, 4, 11, 162, 2910, 1, 50],
//     [10, 0, 3, 37, 855, 0, 80],
//     [10, 0, 8, 94, 1229, 0, 14],
//     [10, 0, 8, 103, 1327, 0, 5],
//     [10, 0, 8, 166, 1388, 0, 49],
//     [10, 1, 0, 9, 119, 0, 73],
//     [10, 1, 0, 9, 2301, 0, 16],
//     [10, 1, 0, 133, 11, 0, 7],
//     [10, 1, 0, 133, 119, 0, 5],
//     [10, 1, 0, 133, 123, 0, 105],
//     [10, 1, 1, 13, 368, 0, 43],
//     [10, 1, 1, 13, 409, 0, 51],
//     [10, 1, 1, 14, 386, 0, 218],
//     [10, 1, 1, 14, 489, 0, 26],
//     [10, 1, 1, 16, 185, 1, 10],
//     [10, 1, 1, 16, 402, 1, 31],
//     [10, 1, 1, 19, 430, 0, 66],
//     [10, 1, 1, 19, 436, 0, 142],
//     [10, 1, 1, 20, 440, 0, 76],
//     [10, 1, 1, 21, 503, 0, 34],
//     [10, 1, 1, 25, 179, 0, 55],
//     [10, 1, 2, 10, 555, 0, 533],
//     [10, 1, 2, 140, 192, 0, 64],
//     [10, 1, 3, 8, 2954, 0, 16],
//     [10, 1, 3, 34, 809, 0, 5],
//     [10, 1, 3, 34, 810, 0, 19],
//     [10, 1, 3, 36, 820, 0, 56],
//     [10, 1, 3, 36, 823, 0, 25],
//     [10, 1, 3, 36, 828, 0, 3],
//     [10, 1, 3, 36, 831, 0, 9],
//     [10, 1, 3, 36, 843, 0, 50],
//     [10, 1, 3, 36, 845, 0, 7],
//     [10, 1, 3, 37, 853, 0, 223],
//     [10, 1, 3, 40, 946, 0, 11],
//     [10, 1, 3, 41, 949, 0, 25],
//     [10, 1, 3, 42, 962, 0, 7],
//     [10, 1, 4, 56, 633, 0, 33],
//     [10, 1, 4, 57, 257, 0, 5],
//     [10, 1, 4, 57, 637, 0, 13],
//     [10, 1, 4, 66, 1901, 0, 8],
//     [10, 1, 4, 66, 2842, 0, 9],
//     [10, 1, 4, 67, 516, 0, 13],
//     [10, 1, 4, 72, 2135, 0, 7],
//     [10, 1, 4, 81, 2445, 0, 5],
//     [10, 1, 5, 1, 1552, 0, 7],
//     [10, 1, 5, 1, 1566, 0, 11],
//     [10, 1, 5, 1, 2991, 0, 2],
//     [10, 1, 5, 3, 1636, 0, 7],
//     [10, 1, 5, 4, 159, 0, 137],
//     [10, 1, 5, 7, 2930, 1, 21],
//     [10, 1, 5, 7, 2985, 0, 1653],
//     [10, 1, 5, 7, 2987, 1, 132],
//     [10, 1, 5, 7, 2991, 0, 615],
//     [10, 1, 5, 126, 533, 0, 16],
//     [10, 1, 5, 126, 1647, 0, 16],
//     [10, 1, 5, 128, 1037, 0, 19],
//     [10, 1, 5, 128, 2395, 0, 239],
//     [10, 1, 5, 128, 2401, 0, 96],
//     [10, 1, 5, 134, 2283, 0, 43],
//     [10, 1, 5, 138, 2766, 1, 10],
//     [10, 1, 5, 139, 2764, 1, 22],
//     [10, 1, 6, 30, 602, 0, 4],
//     [10, 1, 6, 31, 614, 0, 29],
//     [10, 1, 6, 31, 1803, 0, 11],
//     [10, 1, 6, 98, 1266, 0, 31],
//     [10, 1, 6, 101, 1266, 0, 5],
//     [10, 1, 6, 101, 1356, 0, 4],
//     [10, 1, 6, 106, 522, 0, 29],
//     [10, 1, 6, 114, 1855, 0, 44],
//     [10, 1, 6, 135, 2265, 0, 14],
//     [10, 1, 6, 155, 1488, 0, 7],
//     [10, 1, 6, 155, 2508, 0, 4],
//     [10, 1, 6, 167, 629, 0, 8],
//     [10, 1, 6, 167, 1299, 0, 10],
//     [10, 1, 6, 167, 1301, 0, 67],
//     [10, 1, 6, 167, 1700, 0, 112],
//     [10, 1, 6, 167, 2492, 0, 61],
//     [10, 1, 6, 167, 2549, 0, 5],
//     [10, 1, 6, 167, 2552, 0, 6],
//     [10, 1, 6, 167, 2553, 0, 5],
//     [10, 1, 6, 167, 2870, 0, 82],
//     [10, 1, 6, 167, 3000, 0, 7],
//     [10, 1, 8, 87, 236, 1, 11],
//     [10, 1, 8, 100, 1312, 0, 8],
//     [10, 1, 8, 100, 1338, 0, 143],
//     [10, 1, 8, 100, 1345, 0, 14],
//     [10, 1, 8, 103, 1326, 0, 5],
//     [10, 1, 8, 103, 1327, 0, 26],
//     [10, 1, 8, 117, 149, 1, 17],
//     [10, 1, 8, 117, 483, 1, 5],
//     [10, 1, 8, 117, 2812, 1, 46],
//     [10, 1, 8, 159, 1714, 1, 49],
//     [10, 1, 8, 166, 1388, 0, 6],
//     [10, 1, 9, 156, 2254, 0, 59],
//     [10, 1, 9, 156, 2665, 0, 308],
//     [10, 1, 9, 156, 2666, 0, 328],
//     [10, 1, 10, 77, 2650, 1, 5],
//     [10, 1, 10, 161, 2747, 0, 8],
//     [10, 1, 10, 161, 2750, 0, 6],
//     [10, 1, 11, 88, 1209, 0, 7],
//     [10, 1, 11, 96, 1235, 0, 71],
//     [10, 1, 11, 96, 1240, 0, 17],
//     [10, 1, 11, 96, 1451, 0, 26],
//     [10, 1, 11, 105, 1455, 0, 58],
//     [10, 1, 11, 109, 1508, 0, 289],
//     [10, 1, 11, 162, 1935, 1, 22],
//     [10, 1, 11, 162, 1937, 1, 32],
//     [10, 1, 11, 162, 1955, 1, 10],
//     [10, 1, 11, 162, 1960, 1, 24],
//     [10, 1, 11, 162, 1969, 1, 18],
//     [10, 1, 11, 162, 1972, 1, 20],
//     [10, 1, 11, 162, 1981, 1, 32],
//     [10, 1, 11, 162, 2144, 1, 49],
//     [10, 1, 11, 162, 2383, 1, 20],
//     [10, 1, 11, 162, 2787, 1, 85],
//     [10, 1, 11, 162, 2798, 1, 59],
//     [10, 1, 11, 162, 2816, 1, 19],
//     [10, 2, 0, 9, 13, 0, 20],
//     [10, 2, 0, 133, 123, 0, 148],
//     [10, 2, 0, 133, 1624, 0, 36],
//     [10, 2, 0, 133, 2269, 0, 43],
//     [10, 2, 1, 13, 368, 0, 95],
//     [10, 2, 1, 13, 409, 0, 228],
//     [10, 2, 1, 14, 386, 0, 169],
//     [10, 2, 1, 14, 489, 0, 33],
//     [10, 2, 1, 16, 185, 1, 21],
//     [10, 2, 1, 16, 402, 1, 10],
//     [10, 2, 1, 19, 436, 0, 128],
//     [10, 2, 1, 19, 451, 0, 21],
//     [10, 2, 1, 20, 440, 0, 17],
//     [10, 2, 1, 21, 455, 0, 110],
//     [10, 2, 1, 21, 503, 0, 129],
//     [10, 2, 2, 10, 555, 0, 469],
//     [10, 2, 2, 140, 192, 0, 43],
//     [10, 2, 3, 33, 796, 0, 10],
//     [10, 2, 3, 35, 812, 0, 79],
//     [10, 2, 3, 36, 823, 0, 46],
//     [10, 2, 3, 36, 828, 0, 8],
//     [10, 2, 3, 36, 843, 0, 54],
//     [10, 2, 3, 37, 777, 0, 5],
//     [10, 2, 3, 37, 853, 0, 298],
//     [10, 2, 3, 37, 858, 0, 20],
//     [10, 2, 3, 37, 865, 0, 7],
//     [10, 2, 3, 37, 871, 0, 23],
//     [10, 2, 3, 37, 885, 0, 45],
//     [10, 2, 3, 41, 949, 0, 53],
//     [10, 2, 3, 41, 959, 0, 63],
//     [10, 2, 3, 42, 962, 0, 84],
//     [10, 2, 4, 54, 283, 0, 5],
//     [10, 2, 4, 66, 1896, 0, 8],
//     [10, 2, 4, 66, 1908, 0, 12],
//     [10, 2, 4, 66, 1918, 0, 5],
//     [10, 2, 4, 67, 516, 0, 5],
//     [10, 2, 4, 84, 258, 0, 8],
//     [10, 2, 5, 1, 1566, 0, 28],
//     [10, 2, 5, 5, 2934, 0, 29],
//     [10, 2, 5, 7, 2857, 1, 3],
//     [10, 2, 5, 7, 2930, 1, 10],
//     [10, 2, 5, 7, 2985, 0, 2078],
//     [10, 2, 5, 7, 2987, 1, 188],
//     [10, 2, 5, 7, 2991, 0, 801],
//     [10, 2, 5, 126, 539, 0, 31],
//     [10, 2, 5, 128, 2395, 0, 13],
//     [10, 2, 5, 128, 2401, 0, 16],
//     [10, 2, 5, 134, 2283, 0, 35],
//     [10, 2, 5, 139, 2764, 1, 5],
//     [10, 2, 6, 30, 572, 0, 80],
//     [10, 2, 6, 30, 573, 0, 155],
//     [10, 2, 6, 30, 574, 0, 102],
//     [10, 2, 6, 30, 1665, 0, 83],
//     [10, 2, 6, 98, 1150, 0, 7],
//     [10, 2, 6, 101, 2366, 0, 25],
//     [10, 2, 6, 106, 95, 0, 5],
//     [10, 2, 6, 106, 2773, 0, 10],
//     [10, 2, 6, 108, 2773, 0, 10],
//     [10, 2, 6, 114, 1587, 0, 4],
//     [10, 2, 6, 114, 1855, 0, 33],
//     [10, 2, 6, 116, 2544, 0, 5],
//     [10, 2, 6, 135, 1484, 0, 9],
//     [10, 2, 6, 141, 270, 0, 5],
//     [10, 2, 6, 141, 1484, 0, 7],
//     [10, 2, 6, 141, 1486, 0, 14],
//     [10, 2, 6, 155, 1087, 0, 20],
//     [10, 2, 6, 155, 1838, 0, 42],
//     [10, 2, 6, 167, 2491, 0, 31],
//     [10, 2, 6, 167, 2508, 0, 18],
//     [10, 2, 6, 167, 2977, 0, 23],
//     [10, 2, 8, 100, 1312, 0, 12],
//     [10, 2, 8, 100, 1338, 0, 120],
//     [10, 2, 8, 100, 2985, 0, 8],
//     [10, 2, 8, 103, 1326, 0, 19],
//     [10, 2, 8, 103, 1327, 0, 10],
//     [10, 2, 8, 110, 1535, 1, 4],
//     [10, 2, 8, 111, 1601, 1, 9],
//     [10, 2, 8, 117, 483, 1, 48],
//     [10, 2, 8, 117, 952, 1, 20],
//     [10, 2, 8, 166, 1388, 0, 13],
//     [10, 2, 9, 156, 30, 0, 45],
//     [10, 2, 9, 156, 1341, 0, 11],
//     [10, 2, 9, 156, 2665, 0, 524],
//     [10, 2, 9, 160, 2740, 0, 60],
//     [10, 2, 10, 161, 2747, 0, 8],
//     [10, 2, 11, 96, 1235, 0, 104],
//     [10, 2, 11, 96, 1240, 0, 91],
//     [10, 2, 11, 105, 1453, 0, 20],
//     [10, 2, 11, 105, 1455, 0, 109],
//     [10, 2, 11, 109, 1500, 0, 7],
//     [10, 2, 11, 109, 1508, 0, 332],
//     [10, 2, 11, 160, 2740, 0, 12],
//     [10, 2, 11, 162, 1913, 1, 26],
//     [10, 2, 11, 162, 1935, 1, 32],
//     [10, 2, 11, 162, 1937, 1, 8],
//     [10, 2, 11, 162, 1960, 1, 20],
//     [10, 2, 11, 162, 1969, 1, 16],
//     [10, 2, 11, 162, 1972, 1, 17],
//     [10, 2, 11, 162, 1981, 1, 36],
//     [10, 2, 11, 162, 2145, 1, 13],
//     [10, 2, 11, 162, 2798, 1, 62],
//     [10, 3, 0, 9, 119, 0, 38],
//     [10, 3, 0, 9, 121, 0, 16],
//     [10, 3, 0, 9, 123, 0, 41],
//     [10, 3, 0, 9, 2483, 0, 80],
//     [10, 3, 0, 9, 2756, 0, 21],
//     [10, 3, 0, 133, 123, 0, 49],
//     [10, 3, 0, 133, 1624, 0, 38],
//     [10, 3, 1, 13, 327, 0, 21],
//     [10, 3, 1, 13, 368, 0, 25],
//     [10, 3, 1, 13, 409, 0, 49],
//     [10, 3, 1, 14, 386, 0, 37],
//     [10, 3, 1, 14, 489, 0, 26],
//     [10, 3, 1, 19, 436, 0, 135],
//     [10, 3, 1, 19, 444, 0, 16],
//     [10, 3, 1, 20, 438, 0, 7],
//     [10, 3, 1, 20, 440, 0, 11],
//     [10, 3, 1, 20, 498, 0, 13],
//     [10, 3, 1, 21, 503, 0, 62],
//     [10, 3, 1, 22, 450, 1, 27],
//     [10, 3, 1, 25, 180, 0, 49],
//     [10, 3, 2, 10, 555, 0, 496],
//     [10, 3, 2, 140, 192, 0, 122],
//     [10, 3, 3, 34, 800, 0, 12],
//     [10, 3, 3, 35, 812, 0, 129],
//     [10, 3, 3, 37, 853, 0, 40],
//     [10, 3, 3, 38, 893, 0, 19],
//     [10, 3, 3, 39, 928, 0, 5],
//     [10, 3, 3, 39, 935, 0, 17],
//     [10, 3, 3, 41, 949, 0, 18],
//     [10, 3, 3, 41, 959, 0, 9],
//     [10, 3, 3, 42, 962, 0, 126],
//     [10, 3, 3, 43, 965, 0, 5],
//     [10, 3, 3, 43, 969, 0, 10],
//     [10, 3, 4, 53, 2324, 0, 112],
//     [10, 3, 4, 58, 1217, 0, 17],
//     [10, 3, 4, 66, 1908, 0, 5],
//     [10, 3, 4, 67, 514, 0, 10],
//     [10, 3, 4, 67, 516, 0, 5],
//     [10, 3, 5, 1, 1566, 0, 19],
//     [10, 3, 5, 3, 73, 0, 28],
//     [10, 3, 5, 7, 2856, 1, 12],
//     [10, 3, 5, 7, 2930, 1, 14],
//     [10, 3, 5, 7, 2985, 0, 1328],
//     [10, 3, 5, 7, 2987, 1, 42],
//     [10, 3, 5, 7, 2991, 0, 533],
//     [10, 3, 5, 126, 536, 0, 8],
//     [10, 3, 5, 126, 541, 0, 17],
//     [10, 3, 5, 126, 988, 0, 50],
//     [10, 3, 5, 128, 534, 0, 15],
//     [10, 3, 5, 128, 2395, 0, 86],
//     [10, 3, 5, 128, 2401, 0, 14],
//     [10, 3, 5, 134, 2283, 0, 62],
//     [10, 3, 5, 139, 2764, 1, 24],
//     [10, 3, 5, 142, 1703, 0, 13],
//     [10, 3, 6, 31, 1737, 0, 5],
//     [10, 3, 6, 31, 1806, 0, 8],
//     [10, 3, 6, 31, 2260, 0, 11],
//     [10, 3, 6, 32, 2374, 0, 7],
//     [10, 3, 6, 98, 1150, 0, 16],
//     [10, 3, 6, 101, 1069, 0, 7],
//     [10, 3, 6, 106, 2773, 0, 51],
//     [10, 3, 6, 108, 274, 0, 85],
//     [10, 3, 6, 116, 1683, 0, 4],
//     [10, 3, 6, 116, 2467, 0, 11],
//     [10, 3, 6, 116, 2555, 0, 13],
//     [10, 3, 6, 116, 2560, 0, 11],
//     [10, 3, 6, 120, 1881, 0, 18],
//     [10, 3, 6, 120, 2006, 0, 20],
//     [10, 3, 6, 129, 2239, 0, 5],
//     [10, 3, 6, 135, 2062, 0, 225],
//     [10, 3, 6, 135, 2320, 0, 12],
//     [10, 3, 6, 141, 350, 0, 7],
//     [10, 3, 6, 155, 2869, 0, 15],
//     [10, 3, 6, 167, 2520, 0, 63],
//     [10, 3, 6, 167, 2560, 0, 12],
//     [10, 3, 6, 167, 2613, 0, 45],
//     [10, 3, 8, 87, 3, 1, 43],
//     [10, 3, 8, 87, 212, 1, 6],
//     [10, 3, 8, 87, 236, 1, 5],
//     [10, 3, 8, 87, 688, 1, 7],
//     [10, 3, 8, 87, 724, 1, 6],
//     [10, 3, 8, 87, 1511, 1, 7],
//     [10, 3, 8, 87, 1593, 1, 20],
//     [10, 3, 8, 100, 1312, 0, 5],
//     [10, 3, 8, 100, 1338, 0, 265],
//     [10, 3, 8, 100, 1345, 0, 20],
//     [10, 3, 8, 103, 1311, 0, 7],
//     [10, 3, 8, 103, 1327, 0, 52],
//     [10, 3, 8, 110, 2910, 1, 7],
//     [10, 3, 8, 111, 1601, 1, 6],
//     [10, 3, 8, 117, 966, 1, 15],
//     [10, 3, 8, 117, 2215, 1, 10],
//     [10, 3, 8, 154, 2687, 0, 8],
//     [10, 3, 8, 166, 1388, 0, 18],
//     [10, 3, 9, 49, 2473, 0, 345],
//     [10, 3, 9, 156, 2665, 0, 570],
//     [10, 3, 9, 160, 2740, 0, 33],
//     [10, 3, 10, 77, 1910, 1, 5],
//     [10, 3, 11, 96, 1235, 0, 109],
//     [10, 3, 11, 96, 1274, 0, 16],
//     [10, 3, 11, 105, 1290, 0, 10],
//     [10, 3, 11, 105, 1453, 0, 36],
//     [10, 3, 11, 105, 1455, 0, 63],
//     [10, 3, 11, 109, 1240, 0, 17],
//     [10, 3, 11, 109, 1508, 0, 140],
//     [10, 3, 11, 124, 2099, 0, 5],
//     [10, 3, 11, 160, 2740, 0, 10],
//     [10, 3, 11, 162, 1928, 1, 21],
//     [10, 3, 11, 162, 1960, 1, 22],
//     [10, 3, 11, 162, 2425, 1, 60],
//     [10, 3, 11, 162, 2798, 1, 79],
//     [10, 3, 11, 162, 2818, 1, 22],
//     [10, 3, 11, 162, 2822, 1, 10],
//     [10, 3, 11, 162, 2828, 1, 20],
//     [10, 4, 0, 9, 119, 0, 34],
//     [10, 4, 0, 9, 121, 0, 20],
//     [10, 4, 0, 9, 123, 0, 8],
//     [10, 4, 0, 133, 119, 0, 13],
//     [10, 4, 0, 133, 123, 0, 45],
//     [10, 4, 1, 13, 409, 0, 23],
//     [10, 4, 1, 14, 386, 0, 65],
//     [10, 4, 1, 14, 489, 0, 35],
//     [10, 4, 1, 19, 430, 0, 20],
//     [10, 4, 1, 19, 436, 0, 44],
//     [10, 4, 1, 19, 444, 0, 14],
//     [10, 4, 1, 19, 462, 0, 24],
//     [10, 4, 1, 19, 495, 0, 23],
//     [10, 4, 1, 20, 440, 0, 54],
//     [10, 4, 1, 22, 450, 1, 16],
//     [10, 4, 1, 22, 1435, 1, 26],
//     [10, 4, 2, 10, 555, 0, 488],
//     [10, 4, 2, 140, 192, 0, 48],
//     [10, 4, 3, 34, 809, 0, 10],
//     [10, 4, 3, 35, 812, 0, 175],
//     [10, 4, 3, 37, 853, 0, 11],
//     [10, 4, 3, 38, 893, 0, 29],
//     [10, 4, 3, 38, 899, 0, 6],
//     [10, 4, 3, 39, 916, 0, 22],
//     [10, 4, 3, 39, 922, 0, 20],
//     [10, 4, 3, 41, 949, 0, 14],
//     [10, 4, 3, 42, 962, 0, 115],
//     [10, 4, 4, 57, 2326, 0, 5],
//     [10, 4, 5, 7, 2930, 1, 25],
//     [10, 4, 5, 7, 2985, 0, 1681],
//     [10, 4, 5, 7, 2987, 1, 98],
//     [10, 4, 5, 7, 2991, 0, 672],
//     [10, 4, 5, 126, 539, 0, 36],
//     [10, 4, 5, 126, 540, 0, 19],
//     [10, 4, 5, 126, 541, 0, 25],
//     [10, 4, 5, 126, 1444, 0, 30],
//     [10, 4, 5, 126, 2307, 0, 12],
//     [10, 4, 5, 128, 2395, 0, 208],
//     [10, 4, 5, 128, 2401, 0, 88],
//     [10, 4, 5, 134, 2283, 0, 47],
//     [10, 4, 5, 138, 2766, 1, 30],
//     [10, 4, 5, 139, 2764, 1, 53],
//     [10, 4, 5, 148, 2184, 0, 160],
//     [10, 4, 6, 30, 1785, 0, 10],
//     [10, 4, 6, 31, 1724, 0, 11],
//     [10, 4, 6, 98, 1152, 0, 8],
//     [10, 4, 6, 108, 2773, 0, 12],
//     [10, 4, 6, 116, 1401, 0, 4],
//     [10, 4, 6, 116, 1428, 0, 27],
//     [10, 4, 6, 116, 1429, 0, 5],
//     [10, 4, 6, 116, 2904, 0, 20],
//     [10, 4, 6, 135, 1787, 0, 10],
//     [10, 4, 6, 135, 1789, 0, 21],
//     [10, 4, 6, 135, 2063, 0, 30],
//     [10, 4, 6, 155, 659, 0, 10],
//     [10, 4, 6, 155, 1881, 0, 30],
//     [10, 4, 6, 155, 2620, 0, 5],
//     [10, 4, 6, 167, 1014, 0, 8],
//     [10, 4, 6, 167, 1015, 0, 37],
//     [10, 4, 6, 167, 1017, 0, 51],
//     [10, 4, 6, 167, 1023, 0, 60],
//     [10, 4, 6, 167, 2502, 0, 49],
//     [10, 4, 6, 167, 2590, 0, 84],
//     [10, 4, 8, 44, 681, 1, 8],
//     [10, 4, 8, 44, 710, 1, 8],
//     [10, 4, 8, 100, 1312, 0, 5],
//     [10, 4, 8, 100, 1338, 0, 210],
//     [10, 4, 8, 100, 1345, 0, 12],
//     [10, 4, 8, 103, 1326, 0, 49],
//     [10, 4, 8, 103, 1327, 0, 59],
//     [10, 4, 8, 110, 1535, 1, 6],
//     [10, 4, 8, 111, 1595, 1, 6],
//     [10, 4, 8, 117, 483, 1, 12],
//     [10, 4, 8, 166, 1388, 0, 17],
//     [10, 4, 9, 49, 1007, 0, 90],
//     [10, 4, 9, 156, 2665, 0, 575],
//     [10, 4, 10, 161, 2747, 0, 5],
//     [10, 4, 11, 88, 1169, 0, 13],
//     [10, 4, 11, 89, 1249, 0, 9],
//     [10, 4, 11, 89, 1395, 0, 7],
//     [10, 4, 11, 96, 1235, 0, 110],
//     [10, 4, 11, 96, 1240, 0, 7],
//     [10, 4, 11, 105, 1455, 0, 145],
//     [10, 4, 11, 105, 1456, 0, 42],
//     [10, 4, 11, 105, 2740, 0, 31],
//     [10, 4, 11, 109, 1508, 0, 109],
//     [10, 4, 11, 149, 1018, 0, 37],
//     [10, 4, 11, 160, 2740, 0, 54],
//     [10, 4, 11, 162, 1508, 1, 4],
//     [10, 4, 11, 162, 1937, 1, 23],
//     [10, 4, 11, 162, 1939, 1, 28],
//     [10, 4, 11, 162, 1969, 1, 13],
//     [10, 4, 11, 162, 2383, 1, 18],
//     [10, 4, 11, 162, 2798, 1, 35],
//     [10, 4, 11, 162, 2824, 1, 10],
//     [10, 4, 11, 162, 2828, 1, 5],
//     [9, 0, 5, 7, 2985, 0, 20],
//     [9, 1, 0, 133, 17, 0, 31],
//     [9, 1, 0, 133, 117, 0, 42],
//     [9, 1, 0, 133, 123, 0, 42],
//     [9, 1, 0, 133, 128, 0, 25],
//     [9, 1, 0, 133, 2236, 0, 30],
//     [9, 1, 0, 133, 2661, 0, 52],
//     [9, 1, 0, 133, 2947, 0, 7],
//     [9, 1, 1, 13, 186, 0, 69],
//     [9, 1, 1, 13, 396, 0, 16],
//     [9, 1, 1, 14, 489, 0, 114],
//     [9, 1, 1, 15, 399, 0, 26],
//     [9, 1, 1, 16, 396, 1, 23],
//     [9, 1, 1, 16, 402, 1, 36],
//     [9, 1, 1, 19, 428, 0, 14],
//     [9, 1, 1, 19, 2631, 0, 53],
//     [9, 1, 1, 20, 440, 0, 114],
//     [9, 1, 1, 20, 442, 0, 449],
//     [9, 1, 1, 20, 498, 0, 67],
//     [9, 1, 1, 20, 2798, 0, 6],
//     [9, 1, 2, 10, 303, 0, 15],
//     [9, 1, 2, 10, 553, 0, 19],
//     [9, 1, 2, 46, 2798, 0, 10],
//     [9, 1, 3, 34, 800, 0, 7],
//     [9, 1, 3, 34, 829, 0, 21],
//     [9, 1, 3, 35, 812, 0, 23],
//     [9, 1, 3, 36, 823, 0, 69],
//     [9, 1, 3, 36, 1617, 0, 10],
//     [9, 1, 3, 36, 2192, 0, 6],
//     [9, 1, 3, 37, 883, 0, 3],
//     [9, 1, 3, 43, 794, 0, 14],
//     [9, 1, 4, 57, 257, 0, 4],
//     [9, 1, 4, 67, 516, 0, 5],
//     [9, 1, 4, 67, 519, 0, 15],
//     [9, 1, 4, 69, 28, 0, 349],
//     [9, 1, 4, 106, 2773, 0, 8],
//     [9, 1, 5, 1, 1566, 0, 8],
//     [9, 1, 5, 1, 1567, 0, 6],
//     [9, 1, 5, 3, 1526, 0, 7],
//     [9, 1, 5, 7, 1562, 1, 194],
//     [9, 1, 5, 7, 1817, 1, 9],
//     [9, 1, 5, 7, 2401, 0, 10],
//     [9, 1, 5, 7, 2930, 1, 5],
//     [9, 1, 5, 7, 2983, 0, 89],
//     [9, 1, 5, 7, 2985, 0, 3152],
//     [9, 1, 5, 7, 2991, 0, 561],
//     [9, 1, 5, 57, 2991, 0, 9],
//     [9, 1, 5, 126, 2204, 0, 20],
//     [9, 1, 5, 128, 1031, 0, 10],
//     [9, 1, 5, 128, 1032, 0, 19],
//     [9, 1, 5, 128, 1040, 0, 5],
//     [9, 1, 5, 128, 2395, 0, 68],
//     [9, 1, 5, 128, 2401, 0, 13],
//     [9, 1, 5, 134, 2283, 0, 27],
//     [9, 1, 5, 138, 304, 1, 65],
//     [9, 1, 5, 138, 2245, 1, 474],
//     [9, 1, 5, 138, 2763, 1, 81],
//     [9, 1, 5, 139, 2765, 1, 30],
//     [9, 1, 6, 31, 198, 0, 24],
//     [9, 1, 6, 31, 199, 0, 51],
//     [9, 1, 6, 31, 244, 0, 15],
//     [9, 1, 6, 31, 564, 0, 5],
//     [9, 1, 6, 31, 1725, 0, 42],
//     [9, 1, 6, 31, 1767, 0, 7],
//     [9, 1, 6, 98, 285, 0, 20],
//     [9, 1, 6, 101, 28, 0, 341],
//     [9, 1, 6, 106, 2769, 0, 10],
//     [9, 1, 6, 106, 2773, 0, 17],
//     [9, 1, 6, 113, 1571, 0, 7],
//     [9, 1, 6, 116, 1681, 0, 23],
//     [9, 1, 6, 116, 1873, 0, 25],
//     [9, 1, 6, 135, 33, 0, 28],
//     [9, 1, 6, 135, 593, 0, 102],
//     [9, 1, 6, 141, 1119, 0, 15],
//     [9, 1, 6, 141, 1860, 0, 21],
//     [9, 1, 6, 167, 2620, 0, 9],
//     [9, 1, 8, 26, 982, 1, 22],
//     [9, 1, 8, 87, 236, 1, 12],
//     [9, 1, 8, 100, 1326, 0, 11],
//     [9, 1, 8, 100, 1338, 0, 102],
//     [9, 1, 8, 100, 1345, 0, 11],
//     [9, 1, 8, 103, 1326, 0, 7],
//     [9, 1, 8, 103, 1327, 0, 10],
//     [9, 1, 8, 107, 2219, 0, 25],
//     [9, 1, 8, 117, 1337, 1, 108],
//     [9, 1, 8, 117, 1835, 1, 22],
//     [9, 1, 8, 163, 2839, 0, 5],
//     [9, 1, 9, 132, 2230, 0, 802],
//     [9, 1, 9, 156, 2665, 0, 282],
//     [9, 1, 9, 160, 2740, 0, 20],
//     [9, 1, 10, 12, 352, 1, 17],
//     [9, 1, 10, 76, 2650, 0, 10],
//     [9, 1, 10, 161, 2650, 0, 6],
//     [9, 1, 11, 89, 1235, 0, 19],
//     [9, 1, 11, 89, 1249, 0, 14],
//     [9, 1, 11, 96, 1235, 0, 74],
//     [9, 1, 11, 105, 1455, 0, 62],
//     [9, 1, 11, 109, 1508, 0, 273],
//     [9, 1, 11, 160, 2740, 0, 12],
//     [9, 1, 11, 162, 1934, 1, 5],
//     [9, 1, 11, 162, 1935, 1, 21],
//     [9, 1, 11, 162, 1958, 1, 5],
//     [9, 1, 11, 162, 1960, 1, 124],
//     [9, 1, 11, 162, 1998, 1, 18],
//     [9, 1, 11, 162, 2013, 1, 16],
//     [9, 1, 11, 162, 2014, 1, 15],
//     [9, 1, 11, 162, 2145, 1, 4],
//     [9, 1, 11, 162, 2385, 1, 5],
//     [9, 1, 11, 162, 2798, 1, 119],
//     [9, 1, 11, 162, 2818, 1, 42],
//     [9, 1, 11, 162, 2823, 1, 8],
//     [9, 2, 0, 9, 116, 0, 18],
//     [9, 2, 0, 133, 117, 0, 14],
//     [9, 2, 0, 133, 123, 0, 30],
//     [9, 2, 0, 133, 128, 0, 34],
//     [9, 2, 0, 133, 2661, 0, 16],
//     [9, 2, 0, 133, 2757, 0, 18],
//     [9, 2, 0, 133, 2947, 0, 50],
//     [9, 2, 1, 13, 186, 0, 230],
//     [9, 2, 1, 14, 489, 0, 157],
//     [9, 2, 1, 15, 399, 0, 10],
//     [9, 2, 1, 19, 428, 0, 20],
//     [9, 2, 1, 19, 472, 0, 11],
//     [9, 2, 1, 19, 2631, 0, 173],
//     [9, 2, 1, 20, 440, 0, 100],
//     [9, 2, 1, 20, 472, 0, 55],
//     [9, 2, 1, 20, 498, 0, 46],
//     [9, 2, 1, 20, 499, 0, 4],
//     [9, 2, 1, 22, 451, 1, 29],
//     [9, 2, 2, 10, 303, 0, 46],
//     [9, 2, 2, 10, 553, 0, 6],
//     [9, 2, 3, 34, 800, 0, 73],
//     [9, 2, 3, 35, 812, 0, 82],
//     [9, 2, 3, 36, 823, 0, 19],
//     [9, 2, 3, 36, 829, 0, 7],
//     [9, 2, 3, 37, 853, 0, 15],
//     [9, 2, 3, 37, 858, 0, 8],
//     [9, 2, 3, 37, 863, 0, 11],
//     [9, 2, 3, 37, 878, 0, 8],
//     [9, 2, 3, 37, 884, 0, 6],
//     [9, 2, 3, 37, 891, 0, 10],
//     [9, 2, 3, 41, 948, 0, 35],
//     [9, 2, 4, 57, 50, 0, 19],
//     [9, 2, 4, 57, 516, 0, 4],
//     [9, 2, 4, 57, 2461, 0, 3],
//     [9, 2, 4, 57, 2463, 0, 6],
//     [9, 2, 4, 57, 3008, 0, 5],
//     [9, 2, 4, 66, 2020, 0, 5],
//     [9, 2, 4, 67, 520, 0, 4],
//     [9, 2, 4, 73, 516, 0, 5],
//     [9, 2, 4, 74, 2469, 0, 14],
//     [9, 2, 5, 1, 1551, 0, 11],
//     [9, 2, 5, 1, 1567, 0, 8],
//     [9, 2, 5, 5, 2931, 0, 30],
//     [9, 2, 5, 6, 2930, 0, 8],
//     [9, 2, 5, 7, 2930, 1, 5],
//     [9, 2, 5, 7, 2983, 0, 86],
//     [9, 2, 5, 7, 2985, 0, 3337],
//     [9, 2, 5, 7, 2991, 0, 842],
//     [9, 2, 5, 126, 2202, 0, 11],
//     [9, 2, 5, 128, 2395, 0, 6],
//     [9, 2, 5, 128, 2401, 0, 26],
//     [9, 2, 5, 134, 2283, 0, 15],
//     [9, 2, 5, 138, 304, 1, 91],
//     [9, 2, 5, 138, 2245, 1, 280],
//     [9, 2, 5, 139, 2765, 1, 9],
//     [9, 2, 6, 30, 559, 0, 114],
//     [9, 2, 6, 98, 1267, 0, 8],
//     [9, 2, 6, 106, 2404, 0, 7],
//     [9, 2, 6, 106, 2771, 0, 5],
//     [9, 2, 6, 106, 2773, 0, 60],
//     [9, 2, 6, 116, 1873, 0, 19],
//     [9, 2, 6, 129, 1712, 0, 6],
//     [9, 2, 6, 141, 272, 0, 15],
//     [9, 2, 6, 141, 283, 0, 5],
//     [9, 2, 6, 141, 1476, 0, 101],
//     [9, 2, 6, 141, 1860, 0, 31],
//     [9, 2, 6, 155, 599, 0, 18],
//     [9, 2, 6, 155, 2469, 0, 7],
//     [9, 2, 6, 155, 2478, 0, 149],
//     [9, 2, 6, 155, 2508, 0, 7],
//     [9, 2, 6, 155, 2518, 0, 5],
//     [9, 2, 8, 1, 1551, 0, 5],
//     [9, 2, 8, 26, 982, 1, 16],
//     [9, 2, 8, 87, 210, 1, 4],
//     [9, 2, 8, 87, 236, 1, 9],
//     [9, 2, 8, 97, 1162, 0, 3],
//     [9, 2, 8, 100, 1338, 0, 102],
//     [9, 2, 8, 100, 1345, 0, 35],
//     [9, 2, 8, 103, 1322, 0, 5],
//     [9, 2, 8, 103, 1323, 0, 3],
//     [9, 2, 8, 103, 1325, 0, 5],
//     [9, 2, 8, 103, 1326, 0, 20],
//     [9, 2, 8, 103, 1327, 0, 10],
//     [9, 2, 8, 103, 1338, 0, 5],
//     [9, 2, 8, 110, 1532, 1, 5],
//     [9, 2, 8, 117, 1337, 1, 125],
//     [9, 2, 8, 117, 1835, 1, 20],
//     [9, 2, 8, 164, 2083, 1, 7],
//     [9, 2, 9, 49, 1007, 0, 90],
//     [9, 2, 9, 132, 2230, 0, 799],
//     [9, 2, 9, 156, 2665, 0, 279],
//     [9, 2, 9, 160, 2740, 0, 135],
//     [9, 2, 10, 161, 2747, 0, 6],
//     [9, 2, 11, 88, 1176, 0, 22],
//     [9, 2, 11, 89, 1172, 0, 28],
//     [9, 2, 11, 89, 2438, 0, 8],
//     [9, 2, 11, 96, 1235, 0, 39],
//     [9, 2, 11, 96, 1236, 0, 39],
//     [9, 2, 11, 96, 1240, 0, 45],
//     [9, 2, 11, 105, 1455, 0, 22],
//     [9, 2, 11, 109, 1508, 0, 315],
//     [9, 2, 11, 160, 2740, 0, 17],
//     [9, 2, 11, 162, 1935, 1, 42],
//     [9, 2, 11, 162, 1955, 1, 12],
//     [9, 2, 11, 162, 1958, 1, 36],
//     [9, 2, 11, 162, 1960, 1, 100],
//     [9, 2, 11, 162, 1969, 1, 5],
//     [9, 2, 11, 162, 1981, 1, 9],
//     [9, 2, 11, 162, 2047, 1, 20],
//     [9, 2, 11, 162, 2145, 1, 7],
//     [9, 2, 11, 162, 2798, 1, 36],
//     [9, 3, 0, 133, 118, 0, 78],
//     [9, 3, 0, 133, 123, 0, 35],
//     [9, 3, 0, 133, 2661, 0, 32],
//     [9, 3, 1, 13, 186, 0, 133],
//     [9, 3, 1, 13, 396, 0, 44],
//     [9, 3, 1, 14, 489, 0, 20],
//     [9, 3, 1, 16, 396, 1, 15],
//     [9, 3, 1, 16, 402, 1, 10],
//     [9, 3, 1, 19, 428, 0, 26],
//     [9, 3, 1, 19, 451, 0, 30],
//     [9, 3, 1, 19, 2631, 0, 62],
//     [9, 3, 1, 20, 440, 0, 57],
//     [9, 3, 1, 20, 472, 0, 90],
//     [9, 3, 1, 20, 498, 0, 77],
//     [9, 3, 1, 20, 499, 0, 61],
//     [9, 3, 1, 20, 2798, 0, 8],
//     [9, 3, 2, 10, 553, 0, 33],
//     [9, 3, 2, 47, 1055, 0, 17],
//     [9, 3, 3, 35, 812, 0, 208],
//     [9, 3, 3, 38, 893, 0, 23],
//     [9, 3, 3, 38, 909, 0, 5],
//     [9, 3, 3, 38, 911, 0, 6],
//     [9, 3, 3, 42, 1616, 0, 8],
//     [9, 3, 4, 56, 42, 0, 19],
//     [9, 3, 4, 56, 637, 0, 280],
//     [9, 3, 4, 56, 1659, 0, 112],
//     [9, 3, 4, 56, 2514, 0, 95],
//     [9, 3, 4, 64, 640, 0, 10],
//     [9, 3, 4, 64, 1683, 0, 10],
//     [9, 3, 4, 67, 509, 0, 3],
//     [9, 3, 4, 67, 511, 0, 10],
//     [9, 3, 4, 67, 516, 0, 6],
//     [9, 3, 4, 71, 2648, 0, 19],
//     [9, 3, 4, 73, 2671, 0, 4],
//     [9, 3, 4, 74, 2507, 0, 4],
//     [9, 3, 5, 1, 1567, 0, 12],
//     [9, 3, 5, 3, 1635, 0, 6],
//     [9, 3, 5, 7, 2983, 0, 157],
//     [9, 3, 5, 7, 2985, 0, 2762],
//     [9, 3, 5, 7, 2991, 0, 747],
//     [9, 3, 5, 126, 543, 0, 44],
//     [9, 3, 5, 126, 2205, 0, 48],
//     [9, 3, 5, 128, 1034, 0, 10],
//     [9, 3, 5, 128, 2395, 0, 28],
//     [9, 3, 5, 128, 2401, 0, 39],
//     [9, 3, 5, 134, 2283, 0, 19],
//     [9, 3, 5, 138, 304, 1, 51],
//     [9, 3, 5, 138, 2245, 1, 274],
//     [9, 3, 5, 138, 2331, 1, 21],
//     [9, 3, 5, 139, 1397, 1, 137],
//     [9, 3, 5, 139, 2763, 1, 17],
//     [9, 3, 6, 30, 2804, 0, 30],
//     [9, 3, 6, 31, 1723, 0, 13],
//     [9, 3, 6, 31, 1768, 0, 4],
//     [9, 3, 6, 113, 2894, 0, 5],
//     [9, 3, 6, 141, 1860, 0, 10],
//     [9, 3, 6, 167, 2468, 0, 9],
//     [9, 3, 6, 167, 2573, 0, 5],
//     [9, 3, 8, 26, 523, 1, 6],
//     [9, 3, 8, 87, 720, 1, 7],
//     [9, 3, 8, 87, 983, 1, 8],
//     [9, 3, 8, 93, 1281, 0, 17],
//     [9, 3, 8, 100, 1338, 0, 144],
//     [9, 3, 8, 100, 1345, 0, 24],
//     [9, 3, 8, 103, 1316, 0, 5],
//     [9, 3, 8, 103, 1326, 0, 6],
//     [9, 3, 8, 103, 1327, 0, 11],
//     [9, 3, 8, 103, 1331, 0, 7],
//     [9, 3, 8, 110, 1535, 1, 7],
//     [9, 3, 8, 117, 1835, 1, 7],
//     [9, 3, 8, 117, 2798, 1, 22],
//     [9, 3, 9, 132, 2230, 0, 905],
//     [9, 3, 9, 156, 2665, 0, 527],
//     [9, 3, 9, 160, 2740, 0, 70],
//     [9, 3, 10, 77, 2650, 1, 5],
//     [9, 3, 11, 96, 1235, 0, 16],
//     [9, 3, 11, 105, 1169, 0, 25],
//     [9, 3, 11, 105, 1451, 0, 28],
//     [9, 3, 11, 105, 1455, 0, 92],
//     [9, 3, 11, 109, 794, 0, 8],
//     [9, 3, 11, 109, 1508, 0, 135],
//     [9, 3, 11, 160, 2740, 0, 10],
//     [9, 3, 11, 162, 1935, 1, 19],
//     [9, 3, 11, 162, 1958, 1, 59],
//     [9, 3, 11, 162, 1960, 1, 62],
//     [9, 3, 11, 162, 1969, 1, 5],
//     [9, 3, 11, 162, 2014, 1, 33],
//     [9, 3, 11, 162, 2021, 1, 12],
//     [9, 3, 11, 162, 2798, 1, 35],
//     [9, 3, 11, 162, 2818, 1, 42],
//     [9, 3, 11, 162, 2833, 1, 5],
//     [9, 4, 0, 133, 17, 0, 12],
//     [9, 4, 0, 133, 123, 0, 18],
//     [9, 4, 0, 133, 128, 0, 37],
//     [9, 4, 0, 133, 2661, 0, 24],
//     [9, 4, 1, 13, 186, 0, 204],
//     [9, 4, 1, 14, 489, 0, 94],
//     [9, 4, 1, 16, 396, 1, 11],
//     [9, 4, 1, 16, 402, 1, 62],
//     [9, 4, 1, 19, 340, 0, 9],
//     [9, 4, 1, 19, 496, 0, 5],
//     [9, 4, 1, 19, 2631, 0, 68],
//     [9, 4, 1, 20, 440, 0, 136],
//     [9, 4, 1, 20, 472, 0, 312],
//     [9, 4, 1, 20, 499, 0, 31],
//     [9, 4, 1, 20, 2798, 0, 40],
//     [9, 4, 1, 22, 451, 1, 30],
//     [9, 4, 2, 10, 553, 0, 81],
//     [9, 4, 2, 47, 1055, 0, 15],
//     [9, 4, 3, 35, 812, 0, 145],
//     [9, 4, 3, 38, 893, 0, 70],
//     [9, 4, 3, 38, 909, 0, 12],
//     [9, 4, 3, 39, 916, 0, 22],
//     [9, 4, 3, 39, 928, 0, 9],
//     [9, 4, 3, 42, 961, 0, 11],
//     [9, 4, 4, 57, 1353, 0, 7],
//     [9, 4, 5, 3, 1526, 0, 21],
//     [9, 4, 5, 7, 1338, 0, 16],
//     [9, 4, 5, 7, 2983, 0, 137],
//     [9, 4, 5, 7, 2985, 0, 3110],
//     [9, 4, 5, 7, 2991, 0, 783],
//     [9, 4, 5, 126, 541, 0, 21],
//     [9, 4, 5, 126, 1639, 0, 20],
//     [9, 4, 5, 126, 1647, 0, 11],
//     [9, 4, 5, 126, 2202, 0, 15],
//     [9, 4, 5, 128, 1031, 0, 8],
//     [9, 4, 5, 128, 1032, 0, 41],
//     [9, 4, 5, 128, 1034, 0, 20],
//     [9, 4, 5, 128, 2395, 0, 5],
//     [9, 4, 5, 128, 2401, 0, 79],
//     [9, 4, 5, 134, 2283, 0, 25],
//     [9, 4, 5, 138, 2245, 1, 208],
//     [9, 4, 5, 138, 2331, 1, 23],
//     [9, 4, 5, 138, 2763, 1, 15],
//     [9, 4, 5, 139, 1397, 1, 92],
//     [9, 4, 6, 31, 1804, 0, 16],
//     [9, 4, 6, 98, 1480, 0, 6],
//     [9, 4, 6, 106, 2773, 0, 20],
//     [9, 4, 6, 108, 1429, 0, 8],
//     [9, 4, 6, 116, 2131, 0, 83],
//     [9, 4, 6, 120, 346, 0, 17],
//     [9, 4, 6, 135, 1759, 0, 7],
//     [9, 4, 6, 135, 1794, 0, 15],
//     [9, 4, 6, 135, 1797, 0, 15],
//     [9, 4, 6, 135, 1798, 0, 26],
//     [9, 4, 6, 135, 2059, 0, 13],
//     [9, 4, 6, 167, 2478, 0, 28],
//     [9, 4, 6, 167, 2518, 0, 84],
//     [9, 4, 6, 167, 2557, 0, 6],
//     [9, 4, 6, 167, 2569, 0, 10],
//     [9, 4, 6, 167, 2871, 0, 22],
//     [9, 4, 8, 87, 687, 1, 12],
//     [9, 4, 8, 87, 1345, 1, 9],
//     [9, 4, 8, 100, 1338, 0, 212],
//     [9, 4, 8, 100, 1345, 0, 37],
//     [9, 4, 8, 103, 1325, 0, 5],
//     [9, 4, 8, 103, 1326, 0, 16],
//     [9, 4, 8, 103, 1327, 0, 25],
//     [9, 4, 8, 103, 3012, 0, 5],
//     [9, 4, 8, 110, 1535, 1, 8],
//     [9, 4, 8, 110, 2035, 1, 11],
//     [9, 4, 8, 117, 1835, 1, 38],
//     [9, 4, 9, 49, 1010, 0, 90],
//     [9, 4, 9, 132, 2230, 0, 960],
//     [9, 4, 9, 156, 2665, 0, 590],
//     [9, 4, 9, 160, 2740, 0, 60],
//     [9, 4, 11, 88, 1169, 0, 35],
//     [9, 4, 11, 88, 1176, 0, 59],
//     [9, 4, 11, 89, 1169, 0, 7],
//     [9, 4, 11, 89, 1183, 0, 9],
//     [9, 4, 11, 96, 1235, 0, 47],
//     [9, 4, 11, 96, 1240, 0, 57],
//     [9, 4, 11, 96, 1461, 0, 8],
//     [9, 4, 11, 105, 1455, 0, 123],
//     [9, 4, 11, 109, 1508, 0, 38],
//     [9, 4, 11, 123, 2100, 0, 5],
//     [9, 4, 11, 124, 2096, 0, 5],
//     [9, 4, 11, 162, 1935, 1, 10],
//     [9, 4, 11, 162, 1960, 1, 117],
//     [9, 4, 11, 162, 1962, 1, 10],
//     [9, 4, 11, 162, 1971, 1, 10],
//     [9, 4, 11, 162, 1974, 1, 15],
//     [9, 4, 11, 162, 2013, 1, 8],
//     [9, 4, 11, 162, 2021, 1, 5],
//     [9, 4, 11, 162, 2047, 1, 9],
//     [9, 4, 11, 162, 2270, 1, 23],
//     [9, 4, 11, 162, 2425, 1, 20],
//     [9, 4, 11, 162, 2428, 1, 8],
//     [9, 4, 11, 162, 2798, 1, 64],
//     [9, 4, 11, 162, 2818, 1, 15],
//     [9, 4, 11, 162, 2833, 1, 13],
//     [3, 0, 1, 14, 324, 0, 15],
//     [3, 0, 3, 36, 774, 0, 7],
//     [3, 0, 4, 70, 642, 0, 10],
//     [3, 0, 5, 4, 163, 0, 34],
//     [3, 0, 11, 162, 2798, 1, 32],
//     [3, 0, 11, 162, 2805, 1, 15],
//     [3, 1, 0, 9, 10, 0, 18],
//     [3, 1, 0, 133, 123, 0, 12],
//     [3, 1, 0, 133, 155, 0, 23],
//     [3, 1, 1, 13, 330, 0, 91],
//     [3, 1, 1, 13, 378, 0, 13],
//     [3, 1, 1, 13, 383, 0, 38],
//     [3, 1, 1, 13, 477, 0, 58],
//     [3, 1, 1, 14, 332, 0, 15],
//     [3, 1, 1, 14, 386, 0, 34],
//     [3, 1, 1, 14, 489, 0, 151],
//     [3, 1, 1, 16, 396, 1, 28],
//     [3, 1, 1, 19, 425, 0, 32],
//     [3, 1, 1, 19, 439, 0, 78],
//     [3, 1, 1, 19, 495, 0, 30],
//     [3, 1, 1, 19, 1675, 0, 105],
//     [3, 1, 1, 19, 2759, 0, 20],
//     [3, 1, 1, 20, 440, 0, 549],
//     [3, 1, 1, 20, 498, 0, 46],
//     [3, 1, 3, 34, 800, 0, 20],
//     [3, 1, 3, 35, 816, 0, 3],
//     [3, 1, 3, 35, 817, 0, 9],
//     [3, 1, 3, 36, 667, 0, 3],
//     [3, 1, 3, 36, 745, 0, 33],
//     [3, 1, 3, 36, 774, 0, 17],
//     [3, 1, 3, 36, 776, 0, 15],
//     [3, 1, 3, 36, 823, 0, 149],
//     [3, 1, 3, 36, 828, 0, 77],
//     [3, 1, 3, 36, 835, 0, 5],
//     [3, 1, 3, 37, 853, 0, 54],
//     [3, 1, 3, 37, 857, 0, 40],
//     [3, 1, 3, 37, 909, 0, 13],
//     [3, 1, 3, 37, 970, 0, 29],
//     [3, 1, 3, 37, 1893, 0, 5],
//     [3, 1, 3, 40, 940, 0, 20],
//     [3, 1, 3, 41, 784, 0, 14],
//     [3, 1, 3, 43, 965, 0, 95],
//     [3, 1, 4, 54, 283, 0, 5],
//     [3, 1, 4, 54, 2841, 0, 3],
//     [3, 1, 4, 57, 1232, 0, 6],
//     [3, 1, 4, 58, 41, 0, 20],
//     [3, 1, 4, 58, 1155, 0, 12],
//     [3, 1, 4, 58, 1156, 0, 13],
//     [3, 1, 4, 58, 1475, 0, 4],
//     [3, 1, 4, 59, 1073, 0, 20],
//     [3, 1, 4, 61, 2454, 0, 5],
//     [3, 1, 4, 67, 515, 0, 7],
//     [3, 1, 4, 67, 516, 0, 20],
//     [3, 1, 4, 72, 645, 0, 5],
//     [3, 1, 4, 72, 1046, 0, 10],
//     [3, 1, 4, 81, 520, 0, 10],
//     [3, 1, 4, 83, 257, 0, 3],
//     [3, 1, 4, 84, 2967, 0, 7],
//     [3, 1, 4, 122, 1919, 0, 10],
//     [3, 1, 5, 1, 1566, 0, 17],
//     [3, 1, 5, 1, 2164, 0, 50],
//     [3, 1, 5, 2, 2985, 0, 4],
//     [3, 1, 5, 2, 2991, 0, 10],
//     [3, 1, 5, 3, 1041, 0, 10],
//     [3, 1, 5, 4, 163, 0, 4014],
//     [3, 1, 5, 4, 1550, 0, 10],
//     [3, 1, 5, 4, 2128, 0, 13],
//     [3, 1, 5, 4, 2982, 0, 38],
//     [3, 1, 5, 7, 163, 0, 54],
//     [3, 1, 5, 7, 1566, 0, 13],
//     [3, 1, 5, 7, 2981, 0, 30],
//     [3, 1, 5, 7, 2985, 0, 17],
//     [3, 1, 5, 126, 533, 0, 40],
//     [3, 1, 5, 126, 1639, 0, 35],
//     [3, 1, 5, 127, 1047, 0, 15],
//     [3, 1, 5, 127, 1048, 0, 18],
//     [3, 1, 5, 127, 1049, 0, 32],
//     [3, 1, 5, 127, 2137, 0, 153],
//     [3, 1, 5, 127, 2395, 0, 9],
//     [3, 1, 5, 128, 995, 0, 6],
//     [3, 1, 5, 128, 1032, 0, 7],
//     [3, 1, 5, 128, 1035, 0, 4],
//     [3, 1, 5, 128, 1036, 0, 16],
//     [3, 1, 5, 128, 2390, 0, 20],
//     [3, 1, 5, 128, 2395, 0, 195],
//     [3, 1, 5, 128, 2401, 0, 183],
//     [3, 1, 5, 128, 2403, 0, 37],
//     [3, 1, 5, 128, 2406, 0, 15],
//     [3, 1, 5, 131, 1494, 0, 88],
//     [3, 1, 5, 134, 2283, 0, 5],
//     [3, 1, 5, 142, 1703, 0, 49],
//     [3, 1, 6, 30, 2680, 0, 165],
//     [3, 1, 6, 31, 200, 0, 10],
//     [3, 1, 6, 31, 613, 0, 66],
//     [3, 1, 6, 31, 1762, 0, 9],
//     [3, 1, 6, 98, 1154, 0, 5],
//     [3, 1, 6, 98, 1285, 0, 30],
//     [3, 1, 6, 101, 1075, 0, 8],
//     [3, 1, 6, 116, 1683, 0, 2],
//     [3, 1, 6, 116, 2945, 0, 3],
//     [3, 1, 6, 141, 1160, 0, 5],
//     [3, 1, 6, 141, 1230, 0, 2],
//     [3, 1, 6, 141, 2638, 0, 8],
//     [3, 1, 6, 155, 286, 0, 25],
//     [3, 1, 6, 155, 1010, 0, 150],
//     [3, 1, 6, 167, 657, 0, 20],
//     [3, 1, 6, 167, 1071, 0, 9],
//     [3, 1, 6, 167, 2350, 0, 13],
//     [3, 1, 6, 167, 3002, 0, 30],
//     [3, 1, 8, 26, 526, 1, 7],
//     [3, 1, 8, 87, 222, 1, 4],
//     [3, 1, 8, 87, 234, 1, 8],
//     [3, 1, 8, 87, 236, 1, 25],
//     [3, 1, 8, 87, 702, 1, 6],
//     [3, 1, 8, 93, 1133, 0, 4],
//     [3, 1, 8, 93, 1176, 0, 6],
//     [3, 1, 8, 93, 1281, 0, 10],
//     [3, 1, 8, 97, 1162, 0, 10],
//     [3, 1, 8, 100, 1083, 0, 10],
//     [3, 1, 8, 100, 1338, 0, 441],
//     [3, 1, 8, 100, 1345, 0, 9],
//     [3, 1, 8, 103, 1326, 0, 17],
//     [3, 1, 8, 103, 1327, 0, 30],
//     [3, 1, 8, 110, 1707, 1, 6],
//     [3, 1, 8, 110, 1976, 1, 4],
//     [3, 1, 8, 117, 386, 1, 6],
//     [3, 1, 8, 117, 420, 1, 35],
//     [3, 1, 8, 117, 699, 1, 5],
//     [3, 1, 8, 117, 716, 1, 21],
//     [3, 1, 8, 117, 1849, 1, 8],
//     [3, 1, 8, 117, 1850, 1, 20],
//     [3, 1, 8, 117, 2793, 1, 10],
//     [3, 1, 8, 117, 2798, 1, 8],
//     [3, 1, 8, 164, 2909, 1, 8],
//     [3, 1, 9, 156, 2416, 0, 407],
//     [3, 1, 9, 156, 2665, 0, 420],
//     [3, 1, 9, 160, 2740, 0, 30],
//     [3, 1, 10, 77, 2650, 1, 8],
//     [3, 1, 11, 96, 1235, 0, 18],
//     [3, 1, 11, 96, 1236, 0, 20],
//     [3, 1, 11, 96, 1240, 0, 117],
//     [3, 1, 11, 105, 1455, 0, 31],
//     [3, 1, 11, 105, 2740, 0, 25],
//     [3, 1, 11, 109, 1508, 0, 882],
//     [3, 1, 11, 149, 1420, 0, 119],
//     [3, 1, 11, 162, 1911, 1, 35],
//     [3, 1, 11, 162, 1933, 1, 8],
//     [3, 1, 11, 162, 1935, 1, 33],
//     [3, 1, 11, 162, 1948, 1, 4],
//     [3, 1, 11, 162, 1958, 1, 24],
//     [3, 1, 11, 162, 1960, 1, 8],
//     [3, 1, 11, 162, 1962, 1, 13],
//     [3, 1, 11, 162, 1980, 1, 11],
//     [3, 1, 11, 162, 1981, 1, 23],
//     [3, 1, 11, 162, 2002, 1, 6],
//     [3, 1, 11, 162, 2039, 1, 42],
//     [3, 1, 11, 162, 2273, 1, 22],
//     [3, 1, 11, 162, 2276, 1, 9],
//     [3, 1, 11, 162, 2425, 1, 15],
//     [3, 1, 11, 162, 2432, 1, 98],
//     [3, 1, 11, 162, 2788, 1, 9],
//     [3, 1, 11, 162, 2798, 1, 101],
//     [3, 1, 11, 162, 2853, 1, 20],
//     [3, 2, 0, 9, 137, 0, 15],
//     [3, 2, 0, 133, 123, 0, 109],
//     [3, 2, 0, 133, 143, 0, 16],
//     [3, 2, 1, 13, 330, 0, 239],
//     [3, 2, 1, 13, 378, 0, 12],
//     [3, 2, 1, 13, 383, 0, 21],
//     [3, 2, 1, 13, 477, 0, 59],
//     [3, 2, 1, 14, 332, 0, 62],
//     [3, 2, 1, 14, 386, 0, 69],
//     [3, 2, 1, 14, 489, 0, 60],
//     [3, 2, 1, 15, 2235, 0, 82],
//     [3, 2, 1, 16, 396, 1, 21],
//     [3, 2, 1, 19, 439, 0, 34],
//     [3, 2, 1, 19, 495, 0, 104],
//     [3, 2, 1, 19, 1675, 0, 183],
//     [3, 2, 1, 19, 2759, 0, 49],
//     [3, 2, 1, 20, 440, 0, 157],
//     [3, 2, 1, 20, 498, 0, 113],
//     [3, 2, 1, 20, 501, 0, 35],
//     [3, 2, 2, 10, 555, 0, 40],
//     [3, 2, 2, 130, 2213, 0, 123],
//     [3, 2, 3, 33, 795, 0, 13],
//     [3, 2, 3, 34, 800, 0, 18],
//     [3, 2, 3, 35, 812, 0, 17],
//     [3, 2, 3, 35, 816, 0, 22],
//     [3, 2, 3, 36, 745, 0, 13],
//     [3, 2, 3, 36, 823, 0, 118],
//     [3, 2, 3, 36, 826, 0, 29],
//     [3, 2, 3, 36, 828, 0, 155],
//     [3, 2, 3, 36, 840, 0, 9],
//     [3, 2, 3, 36, 841, 0, 28],
//     [3, 2, 3, 37, 748, 0, 25],
//     [3, 2, 3, 37, 823, 0, 12],
//     [3, 2, 3, 37, 851, 0, 13],
//     [3, 2, 3, 37, 853, 0, 182],
//     [3, 2, 3, 37, 857, 0, 22],
//     [3, 2, 3, 37, 863, 0, 66],
//     [3, 2, 3, 37, 865, 0, 17],
//     [3, 2, 3, 37, 869, 0, 7],
//     [3, 2, 3, 37, 885, 0, 26],
//     [3, 2, 3, 37, 890, 0, 10],
//     [3, 2, 3, 37, 970, 0, 13],
//     [3, 2, 3, 40, 940, 0, 40],
//     [3, 2, 3, 41, 953, 0, 10],
//     [3, 2, 3, 43, 965, 0, 14],
//     [3, 2, 4, 57, 257, 0, 6],
//     [3, 2, 4, 57, 2464, 0, 6],
//     [3, 2, 4, 66, 1096, 0, 25],
//     [3, 2, 4, 66, 1900, 0, 5],
//     [3, 2, 4, 73, 2436, 0, 10],
//     [3, 2, 4, 79, 2743, 0, 10],
//     [3, 2, 4, 84, 257, 0, 3],
//     [3, 2, 4, 84, 1113, 0, 30],
//     [3, 2, 4, 85, 71, 0, 190],
//     [3, 2, 4, 85, 2976, 0, 74],
//     [3, 2, 5, 2, 2985, 0, 7],
//     [3, 2, 5, 4, 163, 0, 4611],
//     [3, 2, 5, 4, 2124, 0, 22],
//     [3, 2, 5, 4, 2995, 0, 13],
//     [3, 2, 5, 5, 77, 0, 10],
//     [3, 2, 5, 5, 2928, 0, 41],
//     [3, 2, 5, 6, 2238, 0, 15],
//     [3, 2, 5, 6, 2985, 0, 12],
//     [3, 2, 5, 7, 163, 0, 64],
//     [3, 2, 5, 7, 2981, 0, 78],
//     [3, 2, 5, 7, 2985, 0, 149],
//     [3, 2, 5, 7, 2991, 0, 108],
//     [3, 2, 5, 126, 2306, 0, 5],
//     [3, 2, 5, 127, 1047, 0, 14],
//     [3, 2, 5, 127, 1050, 0, 4],
//     [3, 2, 5, 127, 2136, 0, 10],
//     [3, 2, 5, 127, 2137, 0, 150],
//     [3, 2, 5, 128, 2390, 0, 8],
//     [3, 2, 5, 128, 2395, 0, 40],
//     [3, 2, 5, 128, 2401, 0, 81],
//     [3, 2, 5, 128, 2406, 0, 10],
//     [3, 2, 5, 131, 1494, 0, 85],
//     [3, 2, 5, 134, 2283, 0, 8],
//     [3, 2, 5, 142, 1005, 0, 23],
//     [3, 2, 5, 142, 1703, 0, 48],
//     [3, 2, 5, 145, 1702, 0, 6],
//     [3, 2, 6, 30, 608, 0, 100],
//     [3, 2, 6, 30, 2348, 0, 180],
//     [3, 2, 6, 30, 2495, 0, 12],
//     [3, 2, 6, 31, 1721, 0, 74],
//     [3, 2, 6, 31, 1722, 0, 53],
//     [3, 2, 6, 31, 1725, 0, 6],
//     [3, 2, 6, 101, 1093, 0, 9],
//     [3, 2, 6, 101, 1364, 0, 4],
//     [3, 2, 6, 101, 1414, 0, 16],
//     [3, 2, 6, 114, 1655, 0, 10],
//     [3, 2, 6, 114, 1836, 0, 15],
//     [3, 2, 6, 116, 1081, 0, 27],
//     [3, 2, 6, 116, 1092, 0, 36],
//     [3, 2, 6, 116, 1683, 0, 23],
//     [3, 2, 6, 116, 2518, 0, 35],
//     [3, 2, 6, 125, 2910, 0, 4],
//     [3, 2, 6, 135, 2316, 0, 13],
//     [3, 2, 6, 155, 1808, 0, 8],
//     [3, 2, 6, 167, 1467, 0, 201],
//     [3, 2, 6, 167, 2502, 0, 20],
//     [3, 2, 6, 167, 2518, 0, 13],
//     [3, 2, 6, 167, 2590, 0, 25],
//     [3, 2, 6, 167, 2593, 0, 16],
//     [3, 2, 8, 26, 3003, 1, 9],
//     [3, 2, 8, 87, 236, 1, 43],
//     [3, 2, 8, 93, 1176, 0, 5],
//     [3, 2, 8, 100, 1338, 0, 288],
//     [3, 2, 8, 100, 1345, 0, 12],
//     [3, 2, 8, 102, 1072, 0, 25],
//     [3, 2, 8, 102, 1381, 0, 5],
//     [3, 2, 8, 103, 1311, 0, 9],
//     [3, 2, 8, 103, 1326, 0, 14],
//     [3, 2, 8, 103, 1327, 0, 54],
//     [3, 2, 8, 103, 1333, 0, 3],
//     [3, 2, 8, 103, 1382, 0, 6],
//     [3, 2, 8, 110, 1707, 1, 16],
//     [3, 2, 8, 117, 420, 1, 30],
//     [3, 2, 8, 117, 469, 1, 20],
//     [3, 2, 8, 117, 703, 1, 8],
//     [3, 2, 8, 117, 1849, 1, 61],
//     [3, 2, 8, 117, 2226, 1, 5],
//     [3, 2, 8, 117, 2796, 1, 5],
//     [3, 2, 8, 151, 2605, 0, 33],
//     [3, 2, 8, 154, 1305, 0, 11],
//     [3, 2, 8, 154, 2603, 0, 7],
//     [3, 2, 8, 164, 1522, 1, 6],
//     [3, 2, 9, 49, 1007, 0, 91],
//     [3, 2, 9, 156, 725, 0, 11],
//     [3, 2, 9, 156, 2665, 0, 463],
//     [3, 2, 9, 160, 2740, 0, 49],
//     [3, 2, 10, 12, 352, 1, 20],
//     [3, 2, 10, 77, 2650, 1, 14],
//     [3, 2, 10, 153, 2748, 0, 10],
//     [3, 2, 11, 96, 1235, 0, 22],
//     [3, 2, 11, 96, 1236, 0, 21],
//     [3, 2, 11, 96, 1240, 0, 65],
//     [3, 2, 11, 105, 1455, 0, 68],
//     [3, 2, 11, 105, 2740, 0, 24],
//     [3, 2, 11, 109, 1508, 0, 771],
//     [3, 2, 11, 109, 2072, 0, 50],
//     [3, 2, 11, 123, 2107, 0, 164],
//     [3, 2, 11, 162, 1931, 1, 12],
//     [3, 2, 11, 162, 1934, 1, 10],
//     [3, 2, 11, 162, 1935, 1, 41],
//     [3, 2, 11, 162, 1960, 1, 20],
//     [3, 2, 11, 162, 1981, 1, 14],
//     [3, 2, 11, 162, 2013, 1, 23],
//     [3, 2, 11, 162, 2019, 1, 18],
//     [3, 2, 11, 162, 2037, 1, 20],
//     [3, 2, 11, 162, 2040, 1, 21],
//     [3, 2, 11, 162, 2109, 1, 19],
//     [3, 2, 11, 162, 2291, 1, 12],
//     [3, 2, 11, 162, 2432, 1, 27],
//     [3, 2, 11, 162, 2788, 1, 5],
//     [3, 2, 11, 162, 2831, 1, 31],
//     [3, 2, 11, 162, 2833, 1, 7],
//     [3, 2, 11, 162, 2837, 1, 25],
//     [3, 3, 0, 133, 123, 0, 10],
//     [3, 3, 0, 133, 153, 0, 12],
//     [3, 3, 1, 13, 330, 0, 164],
//     [3, 3, 1, 13, 365, 0, 35],
//     [3, 3, 1, 13, 378, 0, 7],
//     [3, 3, 1, 13, 383, 0, 36],
//     [3, 3, 1, 13, 396, 0, 11],
//     [3, 3, 1, 14, 386, 0, 50],
//     [3, 3, 1, 14, 489, 0, 96],
//     [3, 3, 1, 14, 491, 0, 237],
//     [3, 3, 1, 16, 396, 1, 75],
//     [3, 3, 1, 19, 425, 0, 123],
//     [3, 3, 1, 19, 439, 0, 48],
//     [3, 3, 1, 19, 495, 0, 20],
//     [3, 3, 1, 19, 1675, 0, 331],
//     [3, 3, 1, 19, 2759, 0, 125],
//     [3, 3, 1, 20, 440, 0, 97],
//     [3, 3, 1, 20, 498, 0, 219],
//     [3, 3, 1, 22, 451, 1, 20],
//     [3, 3, 2, 10, 555, 0, 30],
//     [3, 3, 2, 130, 2213, 0, 371],
//     [3, 3, 3, 35, 665, 0, 8],
//     [3, 3, 3, 35, 812, 0, 42],
//     [3, 3, 3, 36, 823, 0, 18],
//     [3, 3, 3, 37, 851, 0, 10],
//     [3, 3, 3, 37, 853, 0, 11],
//     [3, 3, 3, 38, 893, 0, 109],
//     [3, 3, 3, 38, 2189, 0, 7],
//     [3, 3, 3, 39, 782, 0, 4],
//     [3, 3, 3, 39, 916, 0, 44],
//     [3, 3, 3, 39, 923, 0, 32],
//     [3, 3, 3, 39, 932, 0, 8],
//     [3, 3, 3, 39, 976, 0, 5],
//     [3, 3, 3, 40, 940, 0, 45],
//     [3, 3, 3, 41, 784, 0, 7],
//     [3, 3, 3, 43, 782, 0, 3],
//     [3, 3, 3, 43, 965, 0, 72],
//     [3, 3, 4, 56, 633, 0, 4],
//     [3, 3, 4, 58, 1221, 0, 18],
//     [3, 3, 4, 58, 1269, 0, 5],
//     [3, 3, 4, 65, 1060, 0, 11],
//     [3, 3, 4, 66, 1891, 0, 10],
//     [3, 3, 4, 66, 1902, 0, 12],
//     [3, 3, 4, 67, 513, 0, 5],
//     [3, 3, 4, 67, 516, 0, 5],
//     [3, 3, 4, 67, 517, 0, 3],
//     [3, 3, 4, 67, 2861, 0, 10],
//     [3, 3, 4, 72, 984, 0, 5],
//     [3, 3, 4, 72, 1411, 0, 12],
//     [3, 3, 4, 72, 1437, 0, 10],
//     [3, 3, 4, 72, 1811, 0, 6],
//     [3, 3, 4, 82, 110, 0, 58],
//     [3, 3, 4, 104, 1695, 0, 8],
//     [3, 3, 4, 122, 1919, 0, 4],
//     [3, 3, 5, 1, 1563, 0, 50],
//     [3, 3, 5, 4, 163, 0, 6309],
//     [3, 3, 5, 6, 2985, 0, 7],
//     [3, 3, 5, 7, 2981, 0, 5],
//     [3, 3, 5, 7, 2985, 0, 58],
//     [3, 3, 5, 127, 2136, 0, 5],
//     [3, 3, 5, 127, 2137, 0, 241],
//     [3, 3, 5, 128, 1036, 0, 7],
//     [3, 3, 5, 128, 1041, 0, 13],
//     [3, 3, 5, 128, 2395, 0, 54],
//     [3, 3, 5, 128, 2401, 0, 130],
//     [3, 3, 5, 131, 1825, 0, 6],
//     [3, 3, 5, 134, 2283, 0, 4],
//     [3, 3, 5, 142, 1703, 0, 43],
//     [3, 3, 5, 147, 2634, 0, 41],
//     [3, 3, 6, 31, 37, 0, 8],
//     [3, 3, 6, 31, 1717, 0, 6],
//     [3, 3, 6, 31, 1718, 0, 16],
//     [3, 3, 6, 32, 655, 0, 15],
//     [3, 3, 6, 98, 1469, 0, 23],
//     [3, 3, 6, 113, 1578, 0, 49],
//     [3, 3, 6, 113, 1581, 0, 15],
//     [3, 3, 6, 114, 1886, 0, 5],
//     [3, 3, 6, 114, 1887, 0, 5],
//     [3, 3, 6, 114, 2808, 0, 8],
//     [3, 3, 6, 116, 1335, 0, 13],
//     [3, 3, 6, 116, 1336, 0, 7],
//     [3, 3, 6, 116, 1689, 0, 8],
//     [3, 3, 6, 119, 1888, 0, 122],
//     [3, 3, 6, 125, 2093, 0, 5],
//     [3, 3, 6, 135, 2316, 0, 11],
//     [3, 3, 6, 167, 655, 0, 14],
//     [3, 3, 6, 167, 1654, 0, 60],
//     [3, 3, 6, 167, 2370, 0, 54],
//     [3, 3, 6, 167, 2457, 0, 4],
//     [3, 3, 6, 167, 2518, 0, 103],
//     [3, 3, 6, 167, 2539, 0, 85],
//     [3, 3, 6, 167, 2555, 0, 8],
//     [3, 3, 6, 167, 2616, 0, 6],
//     [3, 3, 8, 50, 1027, 0, 10],
//     [3, 3, 8, 87, 224, 1, 8],
//     [3, 3, 8, 87, 236, 1, 19],
//     [3, 3, 8, 87, 701, 1, 5],
//     [3, 3, 8, 87, 896, 1, 4],
//     [3, 3, 8, 93, 1176, 0, 12],
//     [3, 3, 8, 93, 1201, 0, 7],
//     [3, 3, 8, 97, 1176, 0, 7],
//     [3, 3, 8, 97, 1253, 0, 12],
//     [3, 3, 8, 97, 1259, 0, 8],
//     [3, 3, 8, 97, 1275, 0, 8],
//     [3, 3, 8, 97, 2907, 0, 6],
//     [3, 3, 8, 100, 1327, 0, 6],
//     [3, 3, 8, 100, 1338, 0, 293],
//     [3, 3, 8, 100, 1345, 0, 27],
//     [3, 3, 8, 100, 1346, 0, 12],
//     [3, 3, 8, 103, 1311, 0, 5],
//     [3, 3, 8, 103, 1326, 0, 18],
//     [3, 3, 8, 103, 1327, 0, 25],
//     [3, 3, 8, 110, 1535, 1, 5],
//     [3, 3, 8, 117, 363, 1, 10],
//     [3, 3, 8, 117, 420, 1, 37],
//     [3, 3, 8, 117, 469, 1, 25],
//     [3, 3, 8, 117, 1355, 1, 20],
//     [3, 3, 8, 117, 1850, 1, 17],
//     [3, 3, 8, 117, 2217, 1, 22],
//     [3, 3, 8, 117, 2760, 1, 41],
//     [3, 3, 8, 164, 1530, 1, 3],
//     [3, 3, 9, 156, 39, 0, 63],
//     [3, 3, 9, 156, 2665, 0, 479],
//     [3, 3, 9, 160, 2740, 0, 30],
//     [3, 3, 10, 12, 2400, 1, 7],
//     [3, 3, 10, 76, 2393, 0, 18],
//     [3, 3, 10, 77, 2650, 1, 10],
//     [3, 3, 11, 89, 1116, 0, 54],
//     [3, 3, 11, 89, 1169, 0, 13],
//     [3, 3, 11, 96, 1177, 0, 14],
//     [3, 3, 11, 96, 1240, 0, 124],
//     [3, 3, 11, 96, 1243, 0, 31],
//     [3, 3, 11, 105, 1292, 0, 10],
//     [3, 3, 11, 105, 1451, 0, 68],
//     [3, 3, 11, 105, 1455, 0, 57],
//     [3, 3, 11, 105, 2740, 0, 48],
//     [3, 3, 11, 109, 1508, 0, 794],
//     [3, 3, 11, 109, 2798, 0, 5],
//     [3, 3, 11, 123, 2111, 0, 6],
//     [3, 3, 11, 124, 2086, 0, 5],
//     [3, 3, 11, 162, 9, 1, 38],
//     [3, 3, 11, 162, 1934, 1, 5],
//     [3, 3, 11, 162, 1935, 1, 23],
//     [3, 3, 11, 162, 1958, 1, 28],
//     [3, 3, 11, 162, 1962, 1, 40],
//     [3, 3, 11, 162, 2007, 1, 10],
//     [3, 3, 11, 162, 2735, 1, 20],
//     [3, 3, 11, 162, 2798, 1, 50],
//     [3, 3, 11, 162, 2828, 1, 27],
//     [3, 3, 11, 162, 2829, 1, 29],
//     [3, 4, 0, 9, 163, 0, 12],
//     [3, 4, 0, 133, 155, 0, 10],
//     [3, 4, 1, 13, 324, 0, 23],
//     [3, 4, 1, 13, 330, 0, 145],
//     [3, 4, 1, 13, 383, 0, 26],
//     [3, 4, 1, 13, 396, 0, 57],
//     [3, 4, 1, 14, 324, 0, 27],
//     [3, 4, 1, 15, 2235, 0, 55],
//     [3, 4, 1, 16, 396, 1, 19],
//     [3, 4, 1, 19, 425, 0, 56],
//     [3, 4, 1, 19, 439, 0, 71],
//     [3, 4, 1, 19, 498, 0, 89],
//     [3, 4, 1, 19, 1675, 0, 257],
//     [3, 4, 1, 19, 2759, 0, 76],
//     [3, 4, 1, 20, 440, 0, 126],
//     [3, 4, 1, 20, 484, 0, 137],
//     [3, 4, 1, 20, 498, 0, 193],
//     [3, 4, 1, 22, 451, 1, 67],
//     [3, 4, 1, 22, 486, 1, 11],
//     [3, 4, 2, 10, 555, 0, 45],
//     [3, 4, 3, 35, 812, 0, 43],
//     [3, 4, 3, 35, 815, 0, 13],
//     [3, 4, 3, 38, 779, 0, 5],
//     [3, 4, 3, 38, 781, 0, 34],
//     [3, 4, 3, 38, 893, 0, 74],
//     [3, 4, 3, 38, 894, 0, 11],
//     [3, 4, 3, 38, 971, 0, 10],
//     [3, 4, 3, 39, 916, 0, 31],
//     [3, 4, 3, 39, 932, 0, 6],
//     [3, 4, 3, 42, 893, 0, 8],
//     [3, 4, 3, 42, 961, 0, 30],
//     [3, 4, 3, 43, 965, 0, 43],
//     [3, 4, 4, 54, 269, 0, 5],
//     [3, 4, 4, 54, 2462, 0, 8],
//     [3, 4, 4, 56, 633, 0, 5],
//     [3, 4, 4, 56, 634, 0, 212],
//     [3, 4, 4, 58, 1483, 0, 5],
//     [3, 4, 4, 64, 1612, 0, 5],
//     [3, 4, 4, 65, 2249, 0, 14],
//     [3, 4, 4, 66, 1908, 0, 7],
//     [3, 4, 4, 67, 514, 0, 16],
//     [3, 4, 4, 67, 516, 0, 5],
//     [3, 4, 4, 72, 985, 0, 6],
//     [3, 4, 4, 72, 987, 0, 4],
//     [3, 4, 4, 72, 1490, 0, 9],
//     [3, 4, 4, 72, 1812, 0, 15],
//     [3, 4, 4, 74, 2467, 0, 4],
//     [3, 4, 4, 75, 2628, 0, 70],
//     [3, 4, 4, 79, 257, 0, 5],
//     [3, 4, 4, 118, 1866, 0, 12],
//     [3, 4, 4, 135, 1807, 0, 2],
//     [3, 4, 5, 4, 163, 0, 4580],
//     [3, 4, 5, 4, 1059, 0, 6],
//     [3, 4, 5, 4, 1563, 0, 94],
//     [3, 4, 5, 5, 2929, 0, 14],
//     [3, 4, 5, 6, 2985, 0, 17],
//     [3, 4, 5, 7, 163, 0, 55],
//     [3, 4, 5, 7, 629, 0, 20],
//     [3, 4, 5, 7, 2985, 0, 137],
//     [3, 4, 5, 7, 2991, 0, 46],
//     [3, 4, 5, 7, 2995, 0, 12],
//     [3, 4, 5, 126, 1647, 0, 80],
//     [3, 4, 5, 126, 1649, 0, 9],
//     [3, 4, 5, 126, 1650, 0, 71],
//     [3, 4, 5, 127, 2137, 0, 93],
//     [3, 4, 5, 128, 2139, 0, 10],
//     [3, 4, 5, 128, 2390, 0, 10],
//     [3, 4, 5, 128, 2395, 0, 29],
//     [3, 4, 5, 128, 2401, 0, 34],
//     [3, 4, 5, 128, 2402, 0, 10],
//     [3, 4, 5, 134, 2283, 0, 26],
//     [3, 4, 5, 136, 1824, 0, 25],
//     [3, 4, 5, 142, 1703, 0, 34],
//     [3, 4, 5, 143, 2951, 0, 69],
//     [3, 4, 6, 31, 201, 0, 15],
//     [3, 4, 6, 31, 621, 0, 10],
//     [3, 4, 6, 31, 1741, 0, 15],
//     [3, 4, 6, 31, 1763, 0, 7],
//     [3, 4, 6, 31, 1776, 0, 10],
//     [3, 4, 6, 32, 56, 0, 20],
//     [3, 4, 6, 32, 1065, 0, 42],
//     [3, 4, 6, 98, 1285, 0, 9],
//     [3, 4, 6, 98, 1504, 0, 17],
//     [3, 4, 6, 98, 1657, 0, 30],
//     [3, 4, 6, 101, 55, 0, 20],
//     [3, 4, 6, 101, 61, 0, 23],
//     [3, 4, 6, 101, 1321, 0, 16],
//     [3, 4, 6, 101, 1377, 0, 20],
//     [3, 4, 6, 113, 2844, 0, 7],
//     [3, 4, 6, 114, 1839, 0, 11],
//     [3, 4, 6, 114, 1907, 0, 4],
//     [3, 4, 6, 114, 2054, 0, 25],
//     [3, 4, 6, 116, 1004, 0, 27],
//     [3, 4, 6, 116, 1059, 0, 12],
//     [3, 4, 6, 116, 1070, 0, 22],
//     [3, 4, 6, 116, 1421, 0, 19],
//     [3, 4, 6, 116, 1429, 0, 16],
//     [3, 4, 6, 120, 348, 0, 26],
//     [3, 4, 6, 125, 2093, 0, 5],
//     [3, 4, 6, 125, 2910, 0, 20],
//     [3, 4, 6, 129, 1652, 0, 6],
//     [3, 4, 6, 129, 2790, 0, 8],
//     [3, 4, 6, 129, 2791, 0, 10],
//     [3, 4, 6, 135, 583, 0, 16],
//     [3, 4, 6, 135, 1215, 0, 4],
//     [3, 4, 6, 135, 1740, 0, 13],
//     [3, 4, 6, 135, 1766, 0, 15],
//     [3, 4, 6, 135, 1774, 0, 25],
//     [3, 4, 6, 135, 1779, 0, 35],
//     [3, 4, 6, 135, 1809, 0, 15],
//     [3, 4, 6, 135, 1820, 0, 5],
//     [3, 4, 6, 135, 1822, 0, 12],
//     [3, 4, 6, 135, 2311, 0, 18],
//     [3, 4, 6, 141, 283, 0, 124],
//     [3, 4, 6, 141, 1090, 0, 16],
//     [3, 4, 6, 141, 1651, 0, 15],
//     [3, 4, 6, 141, 2070, 0, 7],
//     [3, 4, 6, 141, 2660, 0, 29],
//     [3, 4, 6, 155, 2723, 0, 10],
//     [3, 4, 6, 166, 1808, 0, 7],
//     [3, 4, 8, 87, 236, 1, 23],
//     [3, 4, 8, 87, 971, 1, 13],
//     [3, 4, 8, 91, 1396, 0, 12],
//     [3, 4, 8, 92, 1656, 0, 30],
//     [3, 4, 8, 93, 1169, 0, 5],
//     [3, 4, 8, 95, 1233, 0, 876],
//     [3, 4, 8, 98, 1480, 0, 15],
//     [3, 4, 8, 100, 1338, 0, 276],
//     [3, 4, 8, 100, 1345, 0, 12],
//     [3, 4, 8, 100, 1346, 0, 12],
//     [3, 4, 8, 103, 1326, 0, 15],
//     [3, 4, 8, 103, 1327, 0, 43],
//     [3, 4, 8, 103, 1338, 0, 8],
//     [3, 4, 8, 109, 1508, 0, 6],
//     [3, 4, 8, 110, 2910, 1, 6],
//     [3, 4, 8, 111, 1557, 1, 5],
//     [3, 4, 8, 117, 363, 1, 28],
//     [3, 4, 8, 117, 420, 1, 34],
//     [3, 4, 8, 117, 469, 1, 41],
//     [3, 4, 8, 117, 714, 1, 15],
//     [3, 4, 8, 117, 1856, 1, 80],
//     [3, 4, 8, 117, 2224, 1, 11],
//     [3, 4, 8, 117, 2760, 1, 25],
//     [3, 4, 8, 117, 2820, 1, 15],
//     [3, 4, 8, 117, 2948, 1, 90],
//     [3, 4, 9, 156, 39, 0, 48],
//     [3, 4, 9, 156, 718, 0, 7],
//     [3, 4, 9, 156, 2665, 0, 310],
//     [3, 4, 9, 160, 2740, 0, 30],
//     [3, 4, 10, 12, 351, 1, 10],
//     [3, 4, 10, 12, 352, 1, 4],
//     [3, 4, 10, 12, 356, 1, 5],
//     [3, 4, 10, 12, 2650, 1, 14],
//     [3, 4, 10, 77, 2650, 1, 20],
//     [3, 4, 11, 89, 1143, 0, 11],
//     [3, 4, 11, 89, 1169, 0, 21],
//     [3, 4, 11, 89, 1176, 0, 26],
//     [3, 4, 11, 89, 1186, 0, 45],
//     [3, 4, 11, 89, 1251, 0, 33],
//     [3, 4, 11, 89, 1252, 0, 26],
//     [3, 4, 11, 89, 1460, 0, 27],
//     [3, 4, 11, 89, 2443, 0, 14],
//     [3, 4, 11, 89, 2717, 0, 75],
//     [3, 4, 11, 96, 1169, 0, 9],
//     [3, 4, 11, 96, 1177, 0, 41],
//     [3, 4, 11, 96, 1236, 0, 38],
//     [3, 4, 11, 96, 1240, 0, 125],
//     [3, 4, 11, 96, 1248, 0, 26],
//     [3, 4, 11, 96, 2737, 0, 10],
//     [3, 4, 11, 105, 1451, 0, 123],
//     [3, 4, 11, 105, 1455, 0, 79],
//     [3, 4, 11, 105, 1464, 0, 21],
//     [3, 4, 11, 105, 2740, 0, 36],
//     [3, 4, 11, 109, 1508, 0, 674],
//     [3, 4, 11, 123, 2085, 0, 18],
//     [3, 4, 11, 124, 2086, 0, 25],
//     [3, 4, 11, 124, 2096, 0, 27],
//     [3, 4, 11, 162, 1934, 1, 17],
//     [3, 4, 11, 162, 1958, 1, 9],
//     [3, 4, 11, 162, 1960, 1, 67],
//     [3, 4, 11, 162, 1969, 1, 15],
//     [3, 4, 11, 162, 2432, 1, 40],
//     [3, 4, 11, 162, 2796, 1, 15],
//     [3, 4, 11, 162, 2798, 1, 189],
//     [3, 4, 11, 162, 2828, 1, 11],
//     [3, 4, 11, 162, 2837, 1, 25],
//     [3, 4, 11, 162, 2848, 1, 16],
//     [2, 0, 4, 118, 1851, 0, 28],
//     [2, 0, 6, 141, 2417, 0, 7],
//     [2, 1, 0, 9, 116, 0, 172],
//     [2, 1, 0, 9, 136, 0, 6],
//     [2, 1, 0, 133, 123, 0, 194],
//     [2, 1, 0, 133, 139, 0, 24],
//     [2, 1, 1, 13, 174, 0, 118],
//     [2, 1, 1, 13, 175, 0, 51],
//     [2, 1, 1, 13, 323, 0, 4],
//     [2, 1, 1, 13, 361, 0, 37],
//     [2, 1, 1, 13, 364, 0, 113],
//     [2, 1, 1, 13, 366, 0, 67],
//     [2, 1, 1, 13, 370, 0, 134],
//     [2, 1, 1, 13, 408, 0, 58],
//     [2, 1, 1, 13, 487, 0, 72],
//     [2, 1, 1, 14, 385, 0, 13],
//     [2, 1, 1, 14, 386, 0, 134],
//     [2, 1, 1, 16, 184, 1, 27],
//     [2, 1, 1, 16, 359, 1, 17],
//     [2, 1, 1, 16, 396, 1, 8],
//     [2, 1, 1, 19, 308, 0, 37],
//     [2, 1, 1, 19, 425, 0, 97],
//     [2, 1, 1, 19, 444, 0, 40],
//     [2, 1, 1, 19, 495, 0, 99],
//     [2, 1, 1, 20, 440, 0, 103],
//     [2, 1, 2, 10, 169, 0, 182],
//     [2, 1, 2, 46, 2421, 0, 35],
//     [2, 1, 2, 46, 2949, 0, 54],
//     [2, 1, 2, 140, 301, 0, 80],
//     [2, 1, 2, 140, 371, 0, 9],
//     [2, 1, 3, 34, 800, 0, 27],
//     [2, 1, 3, 35, 812, 0, 56],
//     [2, 1, 3, 36, 823, 0, 36],
//     [2, 1, 3, 36, 828, 0, 11],
//     [2, 1, 3, 36, 833, 0, 25],
//     [2, 1, 3, 36, 837, 0, 10],
//     [2, 1, 3, 36, 838, 0, 4],
//     [2, 1, 3, 36, 839, 0, 9],
//     [2, 1, 3, 36, 841, 0, 29],
//     [2, 1, 3, 37, 748, 0, 5],
//     [2, 1, 3, 37, 853, 0, 14],
//     [2, 1, 3, 37, 863, 0, 13],
//     [2, 1, 3, 37, 973, 0, 13],
//     [2, 1, 4, 54, 274, 0, 10],
//     [2, 1, 4, 57, 633, 0, 29],
//     [2, 1, 4, 66, 1891, 0, 10],
//     [2, 1, 4, 66, 1908, 0, 20],
//     [2, 1, 4, 70, 1107, 0, 18],
//     [2, 1, 4, 118, 2799, 0, 5],
//     [2, 1, 5, 1, 1529, 0, 22],
//     [2, 1, 5, 1, 2985, 0, 14],
//     [2, 1, 5, 3, 72, 0, 39],
//     [2, 1, 5, 3, 88, 0, 12],
//     [2, 1, 5, 3, 1003, 0, 14],
//     [2, 1, 5, 3, 1636, 0, 72],
//     [2, 1, 5, 4, 163, 0, 838],
//     [2, 1, 5, 4, 2993, 0, 110],
//     [2, 1, 5, 7, 2985, 0, 25],
//     [2, 1, 5, 7, 2991, 0, 71],
//     [2, 1, 5, 128, 2390, 0, 9],
//     [2, 1, 5, 128, 2394, 0, 37],
//     [2, 1, 5, 128, 2395, 0, 221],
//     [2, 1, 5, 128, 2401, 0, 80],
//     [2, 1, 5, 128, 2405, 0, 27],
//     [2, 1, 5, 134, 2283, 0, 18],
//     [2, 1, 5, 138, 2243, 1, 45],
//     [2, 1, 5, 142, 1703, 0, 367],
//     [2, 1, 6, 30, 1876, 0, 14],
//     [2, 1, 6, 30, 2312, 0, 28],
//     [2, 1, 6, 31, 591, 0, 12],
//     [2, 1, 6, 98, 1808, 0, 4],
//     [2, 1, 6, 101, 1853, 0, 26],
//     [2, 1, 6, 101, 1854, 0, 35],
//     [2, 1, 6, 116, 1678, 0, 7],
//     [2, 1, 6, 116, 2551, 0, 51],
//     [2, 1, 6, 129, 547, 0, 47],
//     [2, 1, 6, 141, 1271, 0, 13],
//     [2, 1, 6, 155, 68, 0, 10],
//     [2, 1, 6, 167, 2464, 0, 5],
//     [2, 1, 6, 167, 2482, 0, 10],
//     [2, 1, 6, 167, 2486, 0, 139],
//     [2, 1, 6, 167, 2999, 0, 20],
//     [2, 1, 8, 26, 101, 1, 5],
//     [2, 1, 8, 44, 236, 1, 5],
//     [2, 1, 8, 50, 1044, 0, 10],
//     [2, 1, 8, 87, 233, 1, 8],
//     [2, 1, 8, 87, 236, 1, 47],
//     [2, 1, 8, 87, 683, 1, 18],
//     [2, 1, 8, 87, 709, 1, 16],
//     [2, 1, 8, 94, 1161, 0, 4],
//     [2, 1, 8, 100, 1338, 0, 342],
//     [2, 1, 8, 100, 1345, 0, 38],
//     [2, 1, 8, 103, 1315, 0, 3],
//     [2, 1, 8, 103, 1326, 0, 72],
//     [2, 1, 8, 103, 1327, 0, 29],
//     [2, 1, 8, 107, 1497, 0, 13],
//     [2, 1, 8, 110, 1529, 1, 6],
//     [2, 1, 8, 110, 1532, 1, 13],
//     [2, 1, 8, 110, 2910, 1, 22],
//     [2, 1, 8, 117, 1621, 1, 5],
//     [2, 1, 8, 117, 1845, 1, 19],
//     [2, 1, 8, 164, 1976, 1, 5],
//     [2, 1, 8, 164, 1986, 1, 20],
//     [2, 1, 8, 164, 2910, 1, 5],
//     [2, 1, 9, 132, 349, 0, 837],
//     [2, 1, 9, 156, 2665, 0, 567],
//     [2, 1, 9, 160, 2740, 0, 82],
//     [2, 1, 10, 77, 1098, 1, 15],
//     [2, 1, 10, 77, 2130, 1, 8],
//     [2, 1, 11, 96, 1236, 0, 41],
//     [2, 1, 11, 96, 1240, 0, 67],
//     [2, 1, 11, 96, 1244, 0, 29],
//     [2, 1, 11, 105, 1455, 0, 28],
//     [2, 1, 11, 105, 2740, 0, 16],
//     [2, 1, 11, 109, 1508, 0, 632],
//     [2, 1, 11, 109, 2728, 0, 15],
//     [2, 1, 11, 123, 2106, 0, 261],
//     [2, 1, 11, 162, 1935, 1, 47],
//     [2, 1, 11, 162, 1955, 1, 10],
//     [2, 1, 11, 162, 1969, 1, 12],
//     [2, 1, 11, 162, 1970, 1, 10],
//     [2, 1, 11, 162, 1983, 1, 39],
//     [2, 1, 11, 162, 2015, 1, 25],
//     [2, 1, 11, 162, 2026, 1, 38],
//     [2, 1, 11, 162, 2057, 1, 14],
//     [2, 1, 11, 162, 2222, 1, 20],
//     [2, 1, 11, 162, 2427, 1, 20],
//     [2, 1, 11, 162, 2798, 1, 35],
//     [2, 1, 11, 162, 2814, 1, 9],
//     [2, 1, 11, 162, 2818, 1, 19],
//     [2, 2, 0, 9, 116, 0, 28],
//     [2, 2, 0, 9, 122, 0, 36],
//     [2, 2, 0, 9, 2708, 0, 55],
//     [2, 2, 0, 133, 123, 0, 165],
//     [2, 2, 0, 133, 126, 0, 25],
//     [2, 2, 0, 133, 127, 0, 20],
//     [2, 2, 1, 13, 294, 0, 12],
//     [2, 2, 1, 13, 327, 0, 10],
//     [2, 2, 1, 13, 361, 0, 45],
//     [2, 2, 1, 13, 364, 0, 141],
//     [2, 2, 1, 13, 366, 0, 348],
//     [2, 2, 1, 13, 369, 0, 139],
//     [2, 2, 1, 13, 408, 0, 71],
//     [2, 2, 1, 13, 423, 0, 163],
//     [2, 2, 1, 13, 487, 0, 216],
//     [2, 2, 1, 14, 174, 0, 215],
//     [2, 2, 1, 16, 184, 1, 97],
//     [2, 2, 1, 16, 493, 1, 58],
//     [2, 2, 1, 19, 425, 0, 89],
//     [2, 2, 1, 19, 495, 0, 21],
//     [2, 2, 1, 20, 440, 0, 298],
//     [2, 2, 1, 22, 451, 1, 21],
//     [2, 2, 2, 10, 175, 0, 158],
//     [2, 2, 2, 10, 301, 0, 221],
//     [2, 2, 2, 46, 2421, 0, 68],
//     [2, 2, 2, 140, 301, 0, 121],
//     [2, 2, 2, 140, 371, 0, 83],
//     [2, 2, 3, 34, 805, 0, 14],
//     [2, 2, 3, 35, 812, 0, 143],
//     [2, 2, 3, 35, 972, 0, 16],
//     [2, 2, 3, 36, 775, 0, 5],
//     [2, 2, 3, 36, 785, 0, 4],
//     [2, 2, 3, 36, 823, 0, 13],
//     [2, 2, 3, 36, 828, 0, 27],
//     [2, 2, 3, 36, 837, 0, 8],
//     [2, 2, 3, 36, 841, 0, 5],
//     [2, 2, 3, 37, 852, 0, 24],
//     [2, 2, 3, 37, 853, 0, 25],
//     [2, 2, 3, 37, 863, 0, 16],
//     [2, 2, 3, 37, 916, 0, 8],
//     [2, 2, 3, 37, 2707, 0, 5],
//     [2, 2, 3, 40, 945, 0, 5],
//     [2, 2, 3, 41, 783, 0, 7],
//     [2, 2, 4, 54, 281, 0, 9],
//     [2, 2, 4, 57, 3010, 0, 10],
//     [2, 2, 4, 59, 1066, 0, 2],
//     [2, 2, 4, 59, 1352, 0, 35],
//     [2, 2, 4, 59, 1357, 0, 38],
//     [2, 2, 4, 62, 1586, 0, 18],
//     [2, 2, 4, 67, 520, 0, 7],
//     [2, 2, 4, 69, 2671, 0, 4],
//     [2, 2, 4, 72, 113, 0, 19],
//     [2, 2, 4, 72, 2133, 0, 65],
//     [2, 2, 4, 118, 1852, 0, 25],
//     [2, 2, 5, 3, 1003, 0, 13],
//     [2, 2, 5, 3, 1636, 0, 26],
//     [2, 2, 5, 4, 82, 0, 549],
//     [2, 2, 5, 4, 83, 0, 360],
//     [2, 2, 5, 4, 163, 0, 205],
//     [2, 2, 5, 7, 2981, 0, 10],
//     [2, 2, 5, 7, 2985, 0, 130],
//     [2, 2, 5, 7, 2991, 0, 205],
//     [2, 2, 5, 128, 2394, 0, 8],
//     [2, 2, 5, 128, 2395, 0, 38],
//     [2, 2, 5, 128, 2401, 0, 135],
//     [2, 2, 5, 128, 2405, 0, 12],
//     [2, 2, 5, 138, 2243, 1, 15],
//     [2, 2, 5, 142, 1703, 0, 515],
//     [2, 2, 6, 30, 557, 0, 10],
//     [2, 2, 6, 30, 567, 0, 50],
//     [2, 2, 6, 30, 591, 0, 20],
//     [2, 2, 6, 31, 587, 0, 3],
//     [2, 2, 6, 31, 600, 0, 5],
//     [2, 2, 6, 31, 609, 0, 24],
//     [2, 2, 6, 31, 623, 0, 17],
//     [2, 2, 6, 31, 1725, 0, 10],
//     [2, 2, 6, 31, 1771, 0, 10],
//     [2, 2, 6, 31, 2065, 0, 7],
//     [2, 2, 6, 98, 1126, 0, 27],
//     [2, 2, 6, 98, 1488, 0, 14],
//     [2, 2, 6, 101, 27, 0, 82],
//     [2, 2, 6, 101, 1854, 0, 28],
//     [2, 2, 6, 106, 282, 0, 9],
//     [2, 2, 6, 113, 2847, 0, 387],
//     [2, 2, 6, 116, 89, 0, 28],
//     [2, 2, 6, 116, 1674, 0, 6],
//     [2, 2, 6, 116, 1683, 0, 14],
//     [2, 2, 6, 116, 2460, 0, 8],
//     [2, 2, 6, 116, 2516, 0, 12],
//     [2, 2, 6, 116, 2551, 0, 7],
//     [2, 2, 6, 118, 1830, 0, 35],
//     [2, 2, 6, 118, 1852, 0, 40],
//     [2, 2, 6, 125, 2073, 0, 47],
//     [2, 2, 6, 125, 2096, 0, 76],
//     [2, 2, 6, 125, 2100, 0, 27],
//     [2, 2, 6, 125, 2101, 0, 44],
//     [2, 2, 6, 129, 113, 0, 6],
//     [2, 2, 6, 129, 549, 0, 39],
//     [2, 2, 6, 129, 1640, 0, 346],
//     [2, 2, 6, 141, 647, 0, 10],
//     [2, 2, 6, 141, 1993, 0, 27],
//     [2, 2, 6, 155, 2070, 0, 7],
//     [2, 2, 6, 167, 651, 0, 276],
//     [2, 2, 6, 167, 1300, 0, 71],
//     [2, 2, 6, 167, 2458, 0, 58],
//     [2, 2, 6, 167, 2469, 0, 77],
//     [2, 2, 6, 167, 2493, 0, 85],
//     [2, 2, 6, 167, 2502, 0, 28],
//     [2, 2, 6, 167, 2547, 0, 8],
//     [2, 2, 6, 167, 2560, 0, 44],
//     [2, 2, 6, 167, 2615, 0, 10],
//     [2, 2, 6, 167, 2626, 0, 41],
//     [2, 2, 8, 26, 2654, 1, 4],
//     [2, 2, 8, 44, 722, 1, 24],
//     [2, 2, 8, 87, 236, 1, 57],
//     [2, 2, 8, 87, 721, 1, 10],
//     [2, 2, 8, 93, 1176, 0, 3],
//     [2, 2, 8, 97, 1176, 0, 10],
//     [2, 2, 8, 100, 1338, 0, 240],
//     [2, 2, 8, 100, 1345, 0, 9],
//     [2, 2, 8, 100, 1375, 0, 5],
//     [2, 2, 8, 103, 1326, 0, 31],
//     [2, 2, 8, 103, 1382, 0, 7],
//     [2, 2, 8, 117, 2381, 1, 8],
//     [2, 2, 8, 117, 2382, 1, 37],
//     [2, 2, 8, 150, 2525, 0, 10],
//     [2, 2, 8, 151, 2174, 0, 5],
//     [2, 2, 8, 164, 1977, 1, 9],
//     [2, 2, 8, 164, 2031, 1, 3],
//     [2, 2, 9, 132, 349, 0, 1145],
//     [2, 2, 9, 156, 2665, 0, 712],
//     [2, 2, 9, 160, 2740, 0, 60],
//     [2, 2, 9, 166, 2852, 0, 140],
//     [2, 2, 11, 96, 1235, 0, 20],
//     [2, 2, 11, 96, 1236, 0, 25],
//     [2, 2, 11, 96, 1240, 0, 51],
//     [2, 2, 11, 96, 1283, 0, 25],
//     [2, 2, 11, 105, 1455, 0, 44],
//     [2, 2, 11, 105, 2740, 0, 10],
//     [2, 2, 11, 109, 1508, 0, 493],
//     [2, 2, 11, 123, 2095, 0, 24],
//     [2, 2, 11, 124, 2096, 0, 55],
//     [2, 2, 11, 162, 1914, 1, 20],
//     [2, 2, 11, 162, 1934, 1, 12],
//     [2, 2, 11, 162, 1951, 1, 40],
//     [2, 2, 11, 162, 1952, 1, 9],
//     [2, 2, 11, 162, 2386, 1, 15],
//     [2, 2, 11, 162, 2798, 1, 48],
//     [2, 2, 11, 162, 2807, 1, 16],
//     [2, 2, 11, 162, 2818, 1, 23],
//     [2, 2, 11, 162, 2823, 1, 16],
//     [2, 2, 11, 162, 2831, 1, 15],
//     [2, 2, 11, 162, 2833, 1, 15],
//     [2, 2, 11, 162, 2837, 1, 12],
//     [2, 2, 11, 166, 2388, 0, 5],
//     [2, 3, 0, 133, 123, 0, 47],
//     [2, 3, 0, 133, 127, 0, 25],
//     [2, 3, 1, 13, 307, 0, 14],
//     [2, 3, 1, 13, 312, 0, 4],
//     [2, 3, 1, 13, 314, 0, 30],
//     [2, 3, 1, 13, 361, 0, 80],
//     [2, 3, 1, 13, 364, 0, 162],
//     [2, 3, 1, 13, 375, 0, 32],
//     [2, 3, 1, 13, 380, 0, 81],
//     [2, 3, 1, 13, 408, 0, 46],
//     [2, 3, 1, 13, 417, 0, 130],
//     [2, 3, 1, 13, 423, 0, 44],
//     [2, 3, 1, 14, 174, 0, 59],
//     [2, 3, 1, 14, 385, 0, 159],
//     [2, 3, 1, 14, 386, 0, 248],
//     [2, 3, 1, 16, 184, 1, 52],
//     [2, 3, 1, 16, 317, 1, 30],
//     [2, 3, 1, 16, 396, 1, 13],
//     [2, 3, 1, 16, 493, 1, 24],
//     [2, 3, 1, 16, 2698, 1, 10],
//     [2, 3, 1, 19, 296, 0, 12],
//     [2, 3, 1, 19, 344, 0, 25],
//     [2, 3, 1, 19, 425, 0, 111],
//     [2, 3, 1, 19, 444, 0, 51],
//     [2, 3, 1, 20, 440, 0, 115],
//     [2, 3, 1, 22, 451, 1, 22],
//     [2, 3, 2, 10, 170, 0, 9],
//     [2, 3, 2, 10, 176, 0, 110],
//     [2, 3, 2, 10, 301, 0, 215],
//     [2, 3, 2, 10, 554, 0, 16],
//     [2, 3, 2, 140, 177, 0, 104],
//     [2, 3, 2, 140, 300, 0, 66],
//     [2, 3, 2, 140, 302, 0, 39],
//     [2, 3, 3, 33, 795, 0, 44],
//     [2, 3, 3, 35, 812, 0, 64],
//     [2, 3, 3, 35, 814, 0, 10],
//     [2, 3, 3, 35, 1514, 0, 9],
//     [2, 3, 3, 35, 1516, 0, 12],
//     [2, 3, 3, 37, 853, 0, 21],
//     [2, 3, 3, 38, 670, 0, 6],
//     [2, 3, 3, 38, 755, 0, 16],
//     [2, 3, 3, 38, 793, 0, 23],
//     [2, 3, 3, 38, 1068, 0, 17],
//     [2, 3, 3, 39, 915, 0, 5],
//     [2, 3, 3, 39, 916, 0, 5],
//     [2, 3, 3, 40, 945, 0, 10],
//     [2, 3, 3, 42, 961, 0, 10],
//     [2, 3, 4, 54, 270, 0, 4],
//     [2, 3, 4, 67, 505, 0, 5],
//     [2, 3, 4, 67, 516, 0, 5],
//     [2, 3, 4, 69, 2196, 0, 8],
//     [2, 3, 4, 69, 2369, 0, 6],
//     [2, 3, 4, 70, 1872, 0, 22],
//     [2, 3, 4, 72, 113, 0, 12],
//     [2, 3, 4, 74, 2466, 0, 3],
//     [2, 3, 4, 83, 2938, 0, 61],
//     [2, 3, 4, 85, 3005, 0, 10],
//     [2, 3, 5, 4, 163, 0, 171],
//     [2, 3, 5, 4, 2993, 0, 49],
//     [2, 3, 5, 7, 2985, 0, 12],
//     [2, 3, 5, 7, 2991, 0, 80],
//     [2, 3, 5, 128, 2395, 0, 60],
//     [2, 3, 5, 128, 2401, 0, 34],
//     [2, 3, 5, 138, 2243, 1, 51],
//     [2, 3, 5, 142, 1703, 0, 368],
//     [2, 3, 6, 31, 611, 0, 10],
//     [2, 3, 6, 31, 1721, 0, 40],
//     [2, 3, 6, 31, 1726, 0, 43],
//     [2, 3, 6, 32, 662, 0, 80],
//     [2, 3, 6, 98, 270, 0, 8],
//     [2, 3, 6, 98, 1212, 0, 45],
//     [2, 3, 6, 101, 1330, 0, 51],
//     [2, 3, 6, 101, 1354, 0, 25],
//     [2, 3, 6, 101, 1374, 0, 15],
//     [2, 3, 6, 101, 2371, 0, 26],
//     [2, 3, 6, 101, 2751, 0, 53],
//     [2, 3, 6, 106, 270, 0, 6],
//     [2, 3, 6, 106, 1775, 0, 10],
//     [2, 3, 6, 106, 2645, 0, 10],
//     [2, 3, 6, 108, 2971, 0, 6],
//     [2, 3, 6, 113, 2887, 0, 4],
//     [2, 3, 6, 114, 1870, 0, 20],
//     [2, 3, 6, 116, 275, 0, 7],
//     [2, 3, 6, 116, 1685, 0, 8],
//     [2, 3, 6, 118, 1862, 0, 37],
//     [2, 3, 6, 125, 2158, 0, 5],
//     [2, 3, 6, 125, 2754, 0, 26],
//     [2, 3, 6, 129, 1105, 0, 4],
//     [2, 3, 6, 129, 2639, 0, 8],
//     [2, 3, 6, 135, 2317, 0, 13],
//     [2, 3, 6, 155, 2070, 0, 12],
//     [2, 3, 6, 155, 2721, 0, 10],
//     [2, 3, 6, 166, 1415, 0, 20],
//     [2, 3, 6, 167, 1877, 0, 68],
//     [2, 3, 6, 167, 2518, 0, 20],
//     [2, 3, 6, 167, 2559, 0, 7],
//     [2, 3, 6, 167, 2592, 0, 92],
//     [2, 3, 6, 167, 2611, 0, 71],
//     [2, 3, 8, 87, 738, 1, 10],
//     [2, 3, 8, 100, 1338, 0, 101],
//     [2, 3, 8, 100, 1345, 0, 15],
//     [2, 3, 8, 103, 1326, 0, 15],
//     [2, 3, 8, 103, 1374, 0, 6],
//     [2, 3, 8, 117, 410, 1, 4],
//     [2, 3, 8, 117, 2227, 1, 14],
//     [2, 3, 8, 154, 1020, 0, 15],
//     [2, 3, 9, 132, 2231, 0, 230],
//     [2, 3, 9, 156, 2665, 0, 375],
//     [2, 3, 9, 160, 2740, 0, 35],
//     [2, 3, 11, 96, 1236, 0, 94],
//     [2, 3, 11, 96, 1240, 0, 50],
//     [2, 3, 11, 105, 1455, 0, 25],
//     [2, 3, 11, 109, 1508, 0, 123],
//     [2, 3, 11, 162, 1927, 1, 65],
//     [2, 3, 11, 162, 1935, 1, 60],
//     [2, 3, 11, 162, 1955, 1, 8],
//     [2, 3, 11, 162, 2001, 1, 27],
//     [2, 3, 11, 162, 2005, 1, 4],
//     [2, 3, 11, 162, 2147, 1, 10],
//     [2, 3, 11, 162, 2726, 1, 15],
//     [2, 3, 11, 162, 2794, 1, 15],
//     [2, 3, 11, 162, 2798, 1, 75],
//     [2, 3, 11, 162, 2832, 1, 49],
//     [2, 3, 11, 162, 2835, 1, 12],
//     [2, 3, 11, 162, 2959, 1, 41],
//     [2, 4, 0, 133, 123, 0, 143],
//     [2, 4, 1, 13, 312, 0, 10],
//     [2, 4, 1, 13, 314, 0, 37],
//     [2, 4, 1, 13, 361, 0, 85],
//     [2, 4, 1, 13, 366, 0, 24],
//     [2, 4, 1, 13, 367, 0, 23],
//     [2, 4, 1, 13, 405, 0, 20],
//     [2, 4, 1, 13, 417, 0, 22],
//     [2, 4, 1, 13, 423, 0, 264],
//     [2, 4, 1, 14, 371, 0, 8],
//     [2, 4, 1, 14, 386, 0, 232],
//     [2, 4, 1, 16, 184, 1, 85],
//     [2, 4, 1, 16, 320, 1, 14],
//     [2, 4, 1, 16, 493, 1, 32],
//     [2, 4, 1, 19, 425, 0, 123],
//     [2, 4, 1, 19, 444, 0, 61],
//     [2, 4, 1, 20, 440, 0, 75],
//     [2, 4, 1, 21, 470, 0, 43],
//     [2, 4, 1, 22, 504, 1, 38],
//     [2, 4, 2, 10, 175, 0, 155],
//     [2, 4, 2, 10, 301, 0, 173],
//     [2, 4, 2, 10, 313, 0, 72],
//     [2, 4, 2, 10, 554, 0, 16],
//     [2, 4, 2, 140, 301, 0, 124],
//     [2, 4, 3, 35, 812, 0, 130],
//     [2, 4, 3, 35, 1515, 0, 26],
//     [2, 4, 3, 38, 793, 0, 14],
//     [2, 4, 3, 39, 916, 0, 30],
//     [2, 4, 3, 39, 918, 0, 7],
//     [2, 4, 3, 39, 924, 0, 11],
//     [2, 4, 3, 42, 961, 0, 6],
//     [2, 4, 4, 62, 1590, 0, 7],
//     [2, 4, 4, 67, 518, 0, 8],
//     [2, 4, 4, 67, 521, 0, 15],
//     [2, 4, 4, 70, 1872, 0, 15],
//     [2, 4, 4, 71, 1491, 0, 13],
//     [2, 4, 4, 72, 989, 0, 19],
//     [2, 4, 4, 74, 2467, 0, 8],
//     [2, 4, 4, 78, 2659, 0, 470],
//     [2, 4, 4, 78, 3004, 0, 354],
//     [2, 4, 4, 83, 253, 0, 7],
//     [2, 4, 4, 118, 2173, 0, 17],
//     [2, 4, 4, 167, 2536, 0, 148],
//     [2, 4, 5, 4, 163, 0, 239],
//     [2, 4, 5, 4, 2993, 0, 88],
//     [2, 4, 5, 7, 2985, 0, 20],
//     [2, 4, 5, 7, 2991, 0, 8],
//     [2, 4, 5, 128, 1440, 0, 35],
//     [2, 4, 5, 128, 2401, 0, 25],
//     [2, 4, 5, 138, 2243, 1, 56],
//     [2, 4, 5, 142, 1703, 0, 279],
//     [2, 4, 5, 147, 2185, 0, 152],
//     [2, 4, 6, 31, 38, 0, 18],
//     [2, 4, 6, 31, 1723, 0, 7],
//     [2, 4, 6, 31, 1725, 0, 79],
//     [2, 4, 6, 31, 1748, 0, 13],
//     [2, 4, 6, 31, 1749, 0, 26],
//     [2, 4, 6, 98, 1150, 0, 9],
//     [2, 4, 6, 98, 1159, 0, 10],
//     [2, 4, 6, 98, 1421, 0, 7],
//     [2, 4, 6, 98, 1469, 0, 17],
//     [2, 4, 6, 101, 1328, 0, 3],
//     [2, 4, 6, 101, 1347, 0, 10],
//     [2, 4, 6, 101, 2199, 0, 23],
//     [2, 4, 6, 101, 2751, 0, 13],
//     [2, 4, 6, 106, 2645, 0, 10],
//     [2, 4, 6, 106, 2773, 0, 5],
//     [2, 4, 6, 106, 3010, 0, 6],
//     [2, 4, 6, 108, 1421, 0, 5],
//     [2, 4, 6, 108, 2887, 0, 20],
//     [2, 4, 6, 108, 2902, 0, 10],
//     [2, 4, 6, 114, 1870, 0, 26],
//     [2, 4, 6, 116, 1848, 0, 4],
//     [2, 4, 6, 118, 245, 0, 73],
//     [2, 4, 6, 118, 1862, 0, 35],
//     [2, 4, 6, 118, 1867, 0, 20],
//     [2, 4, 6, 125, 2159, 0, 25],
//     [2, 4, 6, 125, 2384, 0, 8],
//     [2, 4, 6, 125, 2752, 0, 36],
//     [2, 4, 6, 125, 2753, 0, 7],
//     [2, 4, 6, 129, 2639, 0, 37],
//     [2, 4, 6, 129, 2640, 0, 20],
//     [2, 4, 6, 129, 2641, 0, 7],
//     [2, 4, 6, 129, 2642, 0, 4],
//     [2, 4, 6, 129, 2644, 0, 4],
//     [2, 4, 6, 129, 2647, 0, 5],
//     [2, 4, 6, 141, 2643, 0, 5],
//     [2, 4, 6, 166, 2639, 0, 10],
//     [2, 4, 6, 167, 1016, 0, 37],
//     [2, 4, 6, 167, 1022, 0, 80],
//     [2, 4, 6, 167, 1329, 0, 20],
//     [2, 4, 6, 167, 1877, 0, 22],
//     [2, 4, 6, 167, 2555, 0, 10],
//     [2, 4, 6, 167, 2587, 0, 61],
//     [2, 4, 6, 167, 2611, 0, 30],
//     [2, 4, 8, 87, 234, 1, 9],
//     [2, 4, 8, 100, 1074, 0, 17],
//     [2, 4, 8, 100, 1338, 0, 98],
//     [2, 4, 8, 100, 1345, 0, 10],
//     [2, 4, 8, 103, 1326, 0, 45],
//     [2, 4, 8, 117, 410, 1, 37],
//     [2, 4, 8, 117, 2156, 1, 15],
//     [2, 4, 8, 117, 2223, 1, 15],
//     [2, 4, 8, 154, 1020, 0, 6],
//     [2, 4, 8, 154, 2351, 0, 114],
//     [2, 4, 9, 132, 349, 0, 630],
//     [2, 4, 9, 132, 2380, 0, 80],
//     [2, 4, 9, 156, 2665, 0, 395],
//     [2, 4, 9, 160, 2740, 0, 70],
//     [2, 4, 10, 77, 2650, 1, 14],
//     [2, 4, 11, 89, 1169, 0, 12],
//     [2, 4, 11, 96, 1169, 0, 24],
//     [2, 4, 11, 96, 1236, 0, 19],
//     [2, 4, 11, 96, 1238, 0, 25],
//     [2, 4, 11, 96, 1240, 0, 16],
//     [2, 4, 11, 105, 1455, 0, 20],
//     [2, 4, 11, 109, 1508, 0, 148],
//     [2, 4, 11, 123, 2111, 0, 9],
//     [2, 4, 11, 124, 2088, 0, 19],
//     [2, 4, 11, 124, 2121, 0, 10],
//     [2, 4, 11, 162, 2428, 1, 36],
//     [2, 4, 11, 162, 2795, 1, 20],
//     [2, 4, 11, 162, 2798, 1, 31],
//     [2, 4, 11, 162, 2814, 1, 12],
//     [2, 4, 11, 162, 2815, 1, 13],
//     [2, 4, 11, 162, 2818, 1, 46],
//     [2, 4, 11, 162, 2845, 1, 15],
//     [11, 0, 5, 142, 1703, 0, 6],
//     [11, 0, 6, 106, 1431, 0, 10],
//     [11, 0, 8, 100, 1338, 0, 7],
//     [11, 0, 11, 162, 2962, 1, 10],
//     [11, 1, 0, 9, 12, 0, 14],
//     [11, 1, 0, 9, 116, 0, 151],
//     [11, 1, 0, 9, 980, 0, 45],
//     [11, 1, 0, 133, 123, 0, 19],
//     [11, 1, 0, 133, 2301, 0, 26],
//     [11, 1, 1, 13, 418, 0, 13],
//     [11, 1, 1, 14, 386, 0, 60],
//     [11, 1, 1, 14, 394, 0, 100],
//     [11, 1, 1, 16, 396, 1, 53],
//     [11, 1, 1, 19, 431, 0, 30],
//     [11, 1, 1, 20, 338, 0, 140],
//     [11, 1, 1, 20, 440, 0, 21],
//     [11, 1, 1, 20, 441, 0, 6],
//     [11, 1, 1, 20, 498, 0, 142],
//     [11, 1, 1, 22, 457, 1, 48],
//     [11, 1, 2, 10, 192, 0, 69],
//     [11, 1, 2, 10, 193, 0, 61],
//     [11, 1, 2, 10, 335, 0, 9],
//     [11, 1, 2, 10, 553, 0, 94],
//     [11, 1, 3, 36, 18, 0, 5],
//     [11, 1, 3, 36, 823, 0, 11],
//     [11, 1, 3, 37, 853, 0, 35],
//     [11, 1, 3, 37, 863, 0, 23],
//     [11, 1, 3, 37, 865, 0, 9],
//     [11, 1, 3, 41, 766, 0, 4],
//     [11, 1, 3, 41, 949, 0, 93],
//     [11, 1, 3, 43, 965, 0, 10],
//     [11, 1, 3, 115, 1517, 0, 145],
//     [11, 1, 4, 52, 1829, 0, 19],
//     [11, 1, 4, 52, 2318, 0, 8],
//     [11, 1, 4, 54, 270, 0, 5],
//     [11, 1, 4, 54, 274, 0, 4],
//     [11, 1, 4, 57, 552, 0, 5],
//     [11, 1, 4, 57, 643, 0, 5],
//     [11, 1, 4, 64, 1687, 0, 5],
//     [11, 1, 4, 67, 35, 0, 13],
//     [11, 1, 4, 67, 516, 0, 5],
//     [11, 1, 4, 67, 517, 0, 4],
//     [11, 1, 4, 67, 518, 0, 5],
//     [11, 1, 4, 72, 991, 0, 6],
//     [11, 1, 5, 1, 1566, 0, 82],
//     [11, 1, 5, 7, 1598, 0, 21],
//     [11, 1, 5, 7, 1604, 0, 27],
//     [11, 1, 5, 7, 2283, 0, 9],
//     [11, 1, 5, 7, 2981, 0, 29],
//     [11, 1, 5, 7, 2985, 0, 838],
//     [11, 1, 5, 7, 2991, 0, 127],
//     [11, 1, 5, 126, 541, 0, 33],
//     [11, 1, 5, 128, 1032, 0, 74],
//     [11, 1, 5, 128, 1038, 0, 5],
//     [11, 1, 5, 128, 2390, 0, 25],
//     [11, 1, 5, 128, 2395, 0, 8],
//     [11, 1, 5, 128, 2401, 0, 46],
//     [11, 1, 5, 131, 2267, 0, 23],
//     [11, 1, 5, 131, 2697, 0, 27],
//     [11, 1, 5, 134, 2283, 0, 340],
//     [11, 1, 5, 139, 2798, 1, 15],
//     [11, 1, 5, 142, 1703, 0, 13],
//     [11, 1, 6, 30, 1056, 0, 300],
//     [11, 1, 6, 30, 1419, 0, 240],
//     [11, 1, 6, 30, 2347, 0, 29],
//     [11, 1, 6, 31, 610, 0, 21],
//     [11, 1, 6, 31, 1743, 0, 30],
//     [11, 1, 6, 64, 1687, 0, 6],
//     [11, 1, 6, 98, 1124, 0, 13],
//     [11, 1, 6, 98, 1478, 0, 16],
//     [11, 1, 6, 101, 1363, 0, 6],
//     [11, 1, 6, 106, 2773, 0, 30],
//     [11, 1, 6, 116, 93, 0, 4],
//     [11, 1, 6, 116, 1404, 0, 24],
//     [11, 1, 6, 116, 1678, 0, 3],
//     [11, 1, 6, 116, 1683, 0, 19],
//     [11, 1, 6, 116, 1687, 0, 7],
//     [11, 1, 6, 120, 1875, 0, 19],
//     [11, 1, 6, 135, 289, 0, 6],
//     [11, 1, 6, 135, 592, 0, 9],
//     [11, 1, 6, 135, 2283, 0, 9],
//     [11, 1, 6, 135, 2321, 0, 41],
//     [11, 1, 6, 141, 270, 0, 42],
//     [11, 1, 6, 141, 643, 0, 5],
//     [11, 1, 6, 155, 276, 0, 5],
//     [11, 1, 6, 155, 706, 0, 26],
//     [11, 1, 6, 155, 1503, 0, 23],
//     [11, 1, 6, 155, 2518, 0, 32],
//     [11, 1, 6, 155, 2541, 0, 315],
//     [11, 1, 6, 167, 1298, 0, 8],
//     [11, 1, 6, 167, 1307, 0, 18],
//     [11, 1, 6, 167, 2469, 0, 7],
//     [11, 1, 6, 167, 2471, 0, 601],
//     [11, 1, 6, 167, 2485, 0, 35],
//     [11, 1, 6, 167, 2494, 0, 22],
//     [11, 1, 6, 167, 2516, 0, 38],
//     [11, 1, 6, 167, 2548, 0, 15],
//     [11, 1, 6, 167, 2586, 0, 92],
//     [11, 1, 6, 167, 2591, 0, 82],
//     [11, 1, 8, 87, 236, 1, 39],
//     [11, 1, 8, 87, 695, 1, 15],
//     [11, 1, 8, 87, 1512, 1, 21],
//     [11, 1, 8, 100, 1338, 0, 263],
//     [11, 1, 8, 103, 1310, 0, 9],
//     [11, 1, 8, 103, 1326, 0, 19],
//     [11, 1, 8, 103, 1327, 0, 37],
//     [11, 1, 8, 111, 1583, 1, 5],
//     [11, 1, 8, 117, 699, 1, 7],
//     [11, 1, 8, 117, 1831, 1, 8],
//     [11, 1, 8, 117, 1834, 1, 17],
//     [11, 1, 8, 117, 1846, 1, 6],
//     [11, 1, 8, 117, 1880, 1, 6],
//     [11, 1, 8, 117, 1947, 1, 17],
//     [11, 1, 8, 117, 1997, 1, 13],
//     [11, 1, 9, 49, 1007, 0, 90],
//     [11, 1, 9, 132, 2230, 0, 711],
//     [11, 1, 9, 156, 680, 0, 9],
//     [11, 1, 9, 156, 2665, 0, 603],
//     [11, 1, 9, 160, 2740, 0, 83],
//     [11, 1, 10, 77, 2650, 1, 15],
//     [11, 1, 11, 89, 1140, 0, 8],
//     [11, 1, 11, 96, 1235, 0, 106],
//     [11, 1, 11, 96, 1236, 0, 17],
//     [11, 1, 11, 96, 1240, 0, 14],
//     [11, 1, 11, 105, 1455, 0, 42],
//     [11, 1, 11, 105, 2740, 0, 5],
//     [11, 1, 11, 109, 1508, 0, 944],
//     [11, 1, 11, 109, 2985, 0, 11],
//     [11, 1, 11, 149, 1419, 0, 470],
//     [11, 1, 11, 160, 2740, 0, 10],
//     [11, 1, 11, 162, 1923, 1, 12],
//     [11, 1, 11, 162, 1935, 1, 26],
//     [11, 1, 11, 162, 1943, 1, 5],
//     [11, 1, 11, 162, 1960, 1, 5],
//     [11, 1, 11, 162, 1981, 1, 10],
//     [11, 1, 11, 162, 2024, 1, 4],
//     [11, 1, 11, 162, 2043, 1, 67],
//     [11, 1, 11, 162, 2386, 1, 40],
//     [11, 1, 11, 162, 2798, 1, 72],
//     [11, 2, 0, 9, 12, 0, 4],
//     [11, 2, 0, 9, 980, 0, 12],
//     [11, 2, 0, 133, 123, 0, 8],
//     [11, 2, 1, 14, 489, 0, 47],
//     [11, 2, 1, 16, 396, 1, 46],
//     [11, 2, 1, 19, 357, 0, 12],
//     [11, 2, 1, 19, 431, 0, 76],
//     [11, 2, 1, 19, 2378, 0, 270],
//     [11, 2, 1, 19, 2798, 0, 18],
//     [11, 2, 1, 20, 440, 0, 100],
//     [11, 2, 1, 20, 498, 0, 30],
//     [11, 2, 2, 10, 192, 0, 89],
//     [11, 2, 2, 10, 193, 0, 122],
//     [11, 2, 3, 36, 823, 0, 60],
//     [11, 2, 3, 36, 828, 0, 14],
//     [11, 2, 3, 36, 843, 0, 7],
//     [11, 2, 3, 37, 51, 0, 8],
//     [11, 2, 3, 37, 853, 0, 97],
//     [11, 2, 3, 37, 863, 0, 34],
//     [11, 2, 3, 37, 865, 0, 56],
//     [11, 2, 3, 37, 872, 0, 11],
//     [11, 2, 3, 37, 928, 0, 6],
//     [11, 2, 3, 41, 949, 0, 20],
//     [11, 2, 3, 43, 965, 0, 9],
//     [11, 2, 3, 115, 1517, 0, 84],
//     [11, 2, 3, 121, 1832, 0, 162],
//     [11, 2, 4, 57, 283, 0, 5],
//     [11, 2, 4, 67, 516, 0, 15],
//     [11, 2, 4, 74, 1709, 0, 5],
//     [11, 2, 4, 84, 257, 0, 10],
//     [11, 2, 4, 104, 2705, 0, 26],
//     [11, 2, 5, 1, 1567, 0, 15],
//     [11, 2, 5, 3, 1637, 0, 6],
//     [11, 2, 5, 4, 86, 0, 46],
//     [11, 2, 5, 7, 86, 0, 4],
//     [11, 2, 5, 7, 1595, 0, 17],
//     [11, 2, 5, 7, 2981, 0, 154],
//     [11, 2, 5, 7, 2985, 0, 1210],
//     [11, 2, 5, 7, 2991, 0, 265],
//     [11, 2, 5, 126, 1644, 0, 17],
//     [11, 2, 5, 128, 2395, 0, 4],
//     [11, 2, 5, 128, 2401, 0, 58],
//     [11, 2, 5, 128, 2981, 0, 6],
//     [11, 2, 5, 131, 2267, 0, 18],
//     [11, 2, 5, 134, 624, 0, 7],
//     [11, 2, 5, 134, 2283, 0, 423],
//     [11, 2, 5, 138, 2798, 1, 9],
//     [11, 2, 5, 142, 1703, 0, 14],
//     [11, 2, 6, 30, 569, 0, 10],
//     [11, 2, 6, 30, 570, 0, 95],
//     [11, 2, 6, 30, 594, 0, 37],
//     [11, 2, 6, 31, 624, 0, 12],
//     [11, 2, 6, 31, 1733, 0, 10],
//     [11, 2, 6, 31, 1821, 0, 12],
//     [11, 2, 6, 32, 661, 0, 17],
//     [11, 2, 6, 32, 664, 0, 71],
//     [11, 2, 6, 98, 1150, 0, 29],
//     [11, 2, 6, 98, 1472, 0, 138],
//     [11, 2, 6, 98, 1477, 0, 10],
//     [11, 2, 6, 101, 58, 0, 105],
//     [11, 2, 6, 101, 1363, 0, 26],
//     [11, 2, 6, 101, 2363, 0, 14],
//     [11, 2, 6, 106, 2404, 0, 10],
//     [11, 2, 6, 106, 2769, 0, 10],
//     [11, 2, 6, 106, 2773, 0, 134],
//     [11, 2, 6, 113, 2082, 0, 9],
//     [11, 2, 6, 113, 2083, 0, 3],
//     [11, 2, 6, 113, 2499, 0, 5],
//     [11, 2, 6, 116, 1684, 0, 53],
//     [11, 2, 6, 116, 2618, 0, 3],
//     [11, 2, 6, 125, 2080, 0, 10],
//     [11, 2, 6, 125, 2084, 0, 17],
//     [11, 2, 6, 125, 2098, 0, 7],
//     [11, 2, 6, 125, 2498, 0, 14],
//     [11, 2, 6, 135, 582, 0, 8],
//     [11, 2, 6, 141, 274, 0, 4],
//     [11, 2, 6, 141, 1487, 0, 24],
//     [11, 2, 6, 141, 1837, 0, 11],
//     [11, 2, 6, 155, 69, 0, 40],
//     [11, 2, 6, 155, 705, 0, 7],
//     [11, 2, 6, 155, 706, 0, 10],
//     [11, 2, 6, 155, 2084, 0, 10],
//     [11, 2, 6, 155, 2341, 0, 32],
//     [11, 2, 6, 155, 2542, 0, 7],
//     [11, 2, 6, 155, 2675, 0, 85],
//     [11, 2, 6, 167, 2079, 0, 93],
//     [11, 2, 6, 167, 2476, 0, 35],
//     [11, 2, 6, 167, 2496, 0, 19],
//     [11, 2, 6, 167, 2499, 0, 4],
//     [11, 2, 6, 167, 2500, 0, 68],
//     [11, 2, 6, 167, 2501, 0, 218],
//     [11, 2, 6, 167, 2508, 0, 39],
//     [11, 2, 6, 167, 2516, 0, 165],
//     [11, 2, 6, 167, 2543, 0, 477],
//     [11, 2, 6, 167, 2560, 0, 9],
//     [11, 2, 6, 167, 2564, 0, 17],
//     [11, 2, 6, 167, 2565, 0, 104],
//     [11, 2, 6, 167, 2582, 0, 46],
//     [11, 2, 6, 167, 2622, 0, 16],
//     [11, 2, 6, 167, 2623, 0, 26],
//     [11, 2, 6, 167, 2965, 0, 14],
//     [11, 2, 8, 28, 551, 0, 17],
//     [11, 2, 8, 48, 2313, 0, 13],
//     [11, 2, 8, 87, 234, 1, 9],
//     [11, 2, 8, 87, 236, 1, 9],
//     [11, 2, 8, 87, 821, 1, 7],
//     [11, 2, 8, 100, 1318, 0, 5],
//     [11, 2, 8, 100, 1326, 0, 7],
//     [11, 2, 8, 100, 1327, 0, 5],
//     [11, 2, 8, 100, 1338, 0, 302],
//     [11, 2, 8, 100, 1345, 0, 33],
//     [11, 2, 8, 100, 1376, 0, 5],
//     [11, 2, 8, 103, 1326, 0, 12],
//     [11, 2, 8, 103, 1327, 0, 33],
//     [11, 2, 8, 110, 1986, 1, 9],
//     [11, 2, 8, 111, 1596, 1, 6],
//     [11, 2, 8, 111, 1602, 1, 10],
//     [11, 2, 8, 117, 675, 1, 10],
//     [11, 2, 8, 117, 679, 1, 30],
//     [11, 2, 8, 117, 2215, 1, 10],
//     [11, 2, 8, 150, 2683, 0, 13],
//     [11, 2, 8, 154, 2625, 0, 45],
//     [11, 2, 8, 154, 2686, 0, 17],
//     [11, 2, 8, 154, 2688, 0, 10],
//     [11, 2, 8, 159, 1906, 1, 10],
//     [11, 2, 8, 163, 2840, 0, 8],
//     [11, 2, 8, 164, 2910, 1, 5],
//     [11, 2, 9, 49, 1007, 0, 90],
//     [11, 2, 9, 132, 2230, 0, 1713],
//     [11, 2, 9, 156, 2665, 0, 305],
//     [11, 2, 9, 156, 2669, 0, 318],
//     [11, 2, 9, 160, 2740, 0, 40],
//     [11, 2, 10, 77, 2650, 1, 8],
//     [11, 2, 11, 88, 1176, 0, 44],
//     [11, 2, 11, 88, 1188, 0, 28],
//     [11, 2, 11, 89, 1169, 0, 14],
//     [11, 2, 11, 89, 1174, 0, 28],
//     [11, 2, 11, 89, 1176, 0, 6],
//     [11, 2, 11, 89, 1185, 0, 48],
//     [11, 2, 11, 89, 1188, 0, 11],
//     [11, 2, 11, 96, 1223, 0, 10],
//     [11, 2, 11, 96, 1235, 0, 109],
//     [11, 2, 11, 96, 1238, 0, 34],
//     [11, 2, 11, 96, 1240, 0, 69],
//     [11, 2, 11, 105, 1455, 0, 59],
//     [11, 2, 11, 105, 1464, 0, 101],
//     [11, 2, 11, 105, 1508, 0, 4],
//     [11, 2, 11, 109, 1508, 0, 597],
//     [11, 2, 11, 160, 2740, 0, 10],
//     [11, 2, 11, 162, 1969, 1, 16],
//     [11, 2, 11, 162, 1980, 1, 10],
//     [11, 2, 11, 162, 2043, 1, 27],
//     [11, 2, 11, 162, 2798, 1, 124],
//     [11, 2, 11, 162, 2957, 1, 12],
//     [11, 3, 0, 9, 116, 0, 20],
//     [11, 3, 0, 9, 2296, 0, 8],
//     [11, 3, 0, 133, 116, 0, 14],
//     [11, 3, 1, 14, 480, 0, 86],
//     [11, 3, 1, 19, 431, 0, 58],
//     [11, 3, 1, 19, 2378, 0, 26],
//     [11, 3, 1, 20, 440, 0, 110],
//     [11, 3, 1, 20, 441, 0, 14],
//     [11, 3, 2, 10, 192, 0, 90],
//     [11, 3, 2, 10, 193, 0, 129],
//     [11, 3, 2, 10, 195, 0, 37],
//     [11, 3, 2, 10, 553, 0, 32],
//     [11, 3, 2, 140, 1409, 0, 110],
//     [11, 3, 3, 34, 800, 0, 21],
//     [11, 3, 3, 38, 751, 0, 8],
//     [11, 3, 3, 38, 893, 0, 26],
//     [11, 3, 3, 38, 900, 0, 25],
//     [11, 3, 3, 39, 914, 0, 6],
//     [11, 3, 3, 39, 916, 0, 18],
//     [11, 3, 3, 39, 917, 0, 12],
//     [11, 3, 3, 39, 922, 0, 12],
//     [11, 3, 3, 42, 961, 0, 8],
//     [11, 3, 3, 43, 965, 0, 43],
//     [11, 3, 3, 43, 968, 0, 16],
//     [11, 3, 3, 115, 1517, 0, 161],
//     [11, 3, 3, 121, 1832, 0, 67],
//     [11, 3, 4, 56, 637, 0, 90],
//     [11, 3, 4, 56, 1102, 0, 5],
//     [11, 3, 4, 57, 518, 0, 5],
//     [11, 3, 4, 58, 1219, 0, 13],
//     [11, 3, 4, 61, 2467, 0, 5],
//     [11, 3, 4, 64, 1102, 0, 30],
//     [11, 3, 4, 64, 1671, 0, 9],
//     [11, 3, 4, 64, 1683, 0, 30],
//     [11, 3, 4, 66, 1889, 0, 4],
//     [11, 3, 4, 67, 514, 0, 5],
//     [11, 3, 4, 67, 516, 0, 25],
//     [11, 3, 5, 1, 1566, 0, 11],
//     [11, 3, 5, 2, 2295, 0, 20],
//     [11, 3, 5, 7, 2283, 0, 16],
//     [11, 3, 5, 7, 2981, 0, 53],
//     [11, 3, 5, 7, 2985, 0, 659],
//     [11, 3, 5, 7, 2991, 0, 176],
//     [11, 3, 5, 27, 2329, 0, 60],
//     [11, 3, 5, 126, 544, 0, 12],
//     [11, 3, 5, 126, 546, 0, 26],
//     [11, 3, 5, 126, 1644, 0, 34],
//     [11, 3, 5, 128, 2395, 0, 10],
//     [11, 3, 5, 128, 2401, 0, 15],
//     [11, 3, 5, 131, 1823, 0, 60],
//     [11, 3, 5, 134, 2283, 0, 581],
//     [11, 3, 5, 139, 2330, 1, 12],
//     [11, 3, 5, 142, 1703, 0, 16],
//     [11, 3, 6, 30, 2505, 0, 10],
//     [11, 3, 6, 30, 2508, 0, 5],
//     [11, 3, 6, 31, 616, 0, 18],
//     [11, 3, 6, 32, 1085, 0, 5],
//     [11, 3, 6, 54, 270, 0, 28],
//     [11, 3, 6, 97, 2505, 0, 6],
//     [11, 3, 6, 98, 1148, 0, 12],
//     [11, 3, 6, 98, 1150, 0, 57],
//     [11, 3, 6, 98, 1157, 0, 20],
//     [11, 3, 6, 101, 1077, 0, 20],
//     [11, 3, 6, 106, 2407, 0, 17],
//     [11, 3, 6, 106, 2505, 0, 9],
//     [11, 3, 6, 106, 2773, 0, 113],
//     [11, 3, 6, 114, 2004, 0, 7],
//     [11, 3, 6, 114, 2505, 0, 6],
//     [11, 3, 6, 116, 270, 0, 4],
//     [11, 3, 6, 116, 274, 0, 15],
//     [11, 3, 6, 116, 1067, 0, 4],
//     [11, 3, 6, 116, 1080, 0, 20],
//     [11, 3, 6, 116, 1084, 0, 68],
//     [11, 3, 6, 116, 1350, 0, 10],
//     [11, 3, 6, 116, 1371, 0, 14],
//     [11, 3, 6, 116, 1502, 0, 11],
//     [11, 3, 6, 116, 1658, 0, 5],
//     [11, 3, 6, 116, 1666, 0, 13],
//     [11, 3, 6, 116, 1667, 0, 5],
//     [11, 3, 6, 116, 1668, 0, 34],
//     [11, 3, 6, 116, 1669, 0, 95],
//     [11, 3, 6, 116, 1672, 0, 25],
//     [11, 3, 6, 116, 1673, 0, 8],
//     [11, 3, 6, 116, 1680, 0, 16],
//     [11, 3, 6, 116, 1682, 0, 82],
//     [11, 3, 6, 116, 1683, 0, 31],
//     [11, 3, 6, 116, 2132, 0, 18],
//     [11, 3, 6, 116, 2198, 0, 196],
//     [11, 3, 6, 116, 2200, 0, 19],
//     [11, 3, 6, 116, 2375, 0, 20],
//     [11, 3, 6, 116, 2505, 0, 382],
//     [11, 3, 6, 116, 2506, 0, 36],
//     [11, 3, 6, 116, 2508, 0, 211],
//     [11, 3, 6, 116, 2511, 0, 13],
//     [11, 3, 6, 116, 2512, 0, 20],
//     [11, 3, 6, 116, 2556, 0, 30],
//     [11, 3, 6, 116, 2561, 0, 229],
//     [11, 3, 6, 116, 2581, 0, 5],
//     [11, 3, 6, 116, 2619, 0, 15],
//     [11, 3, 6, 116, 2889, 0, 8],
//     [11, 3, 6, 135, 1750, 0, 10],
//     [11, 3, 6, 135, 2175, 0, 21],
//     [11, 3, 6, 135, 2193, 0, 32],
//     [11, 3, 6, 141, 2505, 0, 25],
//     [11, 3, 6, 141, 2556, 0, 4],
//     [11, 3, 6, 141, 2581, 0, 7],
//     [11, 3, 6, 141, 2600, 0, 20],
//     [11, 3, 6, 141, 2722, 0, 11],
//     [11, 3, 6, 155, 264, 0, 5],
//     [11, 3, 6, 155, 271, 0, 120],
//     [11, 3, 6, 155, 2451, 0, 3],
//     [11, 3, 6, 155, 2508, 0, 6],
//     [11, 3, 6, 155, 2543, 0, 3],
//     [11, 3, 6, 167, 2507, 0, 9],
//     [11, 3, 6, 167, 2508, 0, 7],
//     [11, 3, 6, 167, 2516, 0, 20],
//     [11, 3, 6, 167, 2560, 0, 13],
//     [11, 3, 6, 167, 2574, 0, 6],
//     [11, 3, 6, 167, 2581, 0, 5],
//     [11, 3, 6, 167, 2866, 0, 182],
//     [11, 3, 8, 87, 4, 1, 3],
//     [11, 3, 8, 87, 205, 1, 15],
//     [11, 3, 8, 87, 2930, 1, 7],
//     [11, 3, 8, 93, 1176, 0, 22],
//     [11, 3, 8, 97, 1133, 0, 12],
//     [11, 3, 8, 97, 1259, 0, 11],
//     [11, 3, 8, 100, 1317, 0, 7],
//     [11, 3, 8, 100, 1338, 0, 412],
//     [11, 3, 8, 100, 1345, 0, 44],
//     [11, 3, 8, 100, 2985, 0, 4],
//     [11, 3, 8, 103, 1326, 0, 29],
//     [11, 3, 8, 103, 1327, 0, 45],
//     [11, 3, 8, 110, 1537, 1, 8],
//     [11, 3, 8, 110, 1606, 1, 11],
//     [11, 3, 8, 110, 2910, 1, 3],
//     [11, 3, 8, 111, 1557, 1, 12],
//     [11, 3, 8, 111, 1596, 1, 9],
//     [11, 3, 8, 111, 1598, 1, 10],
//     [11, 3, 8, 111, 1600, 1, 10],
//     [11, 3, 8, 111, 1602, 1, 19],
//     [11, 3, 8, 111, 2930, 1, 24],
//     [11, 3, 8, 117, 677, 1, 10],
//     [11, 3, 8, 117, 2165, 1, 20],
//     [11, 3, 8, 150, 2535, 0, 10],
//     [11, 3, 8, 150, 2683, 0, 9],
//     [11, 3, 8, 154, 1020, 0, 13],
//     [11, 3, 9, 132, 627, 0, 10],
//     [11, 3, 9, 132, 2129, 0, 9],
//     [11, 3, 9, 132, 2230, 0, 772],
//     [11, 3, 9, 156, 2665, 0, 282],
//     [11, 3, 9, 156, 2691, 0, 123],
//     [11, 3, 9, 156, 2692, 0, 287],
//     [11, 3, 9, 160, 2740, 0, 30],
//     [11, 3, 10, 77, 1112, 1, 6],
//     [11, 3, 10, 77, 2650, 1, 12],
//     [11, 3, 11, 88, 1176, 0, 20],
//     [11, 3, 11, 88, 1182, 0, 11],
//     [11, 3, 11, 89, 1211, 0, 16],
//     [11, 3, 11, 89, 1240, 0, 49],
//     [11, 3, 11, 96, 1176, 0, 12],
//     [11, 3, 11, 96, 1235, 0, 91],
//     [11, 3, 11, 96, 1236, 0, 18],
//     [11, 3, 11, 96, 1240, 0, 15],
//     [11, 3, 11, 96, 1259, 0, 21],
//     [11, 3, 11, 105, 1169, 0, 7],
//     [11, 3, 11, 105, 1455, 0, 56],
//     [11, 3, 11, 105, 1464, 0, 20],
//     [11, 3, 11, 109, 1508, 0, 76],
//     [11, 3, 11, 160, 2740, 0, 12],
//     [11, 3, 11, 162, 1935, 1, 6],
//     [11, 3, 11, 162, 1960, 1, 31],
//     [11, 3, 11, 162, 1969, 1, 11],
//     [11, 3, 11, 162, 1981, 1, 25],
//     [11, 3, 11, 162, 1998, 1, 6],
//     [11, 3, 11, 162, 2043, 1, 15],
//     [11, 3, 11, 162, 2798, 1, 66],
//     [11, 3, 11, 162, 2818, 1, 11],
//     [11, 4, 0, 9, 141, 0, 29],
//     [11, 4, 0, 133, 116, 0, 42],
//     [11, 4, 0, 133, 123, 0, 55],
//     [11, 4, 1, 14, 386, 0, 121],
//     [11, 4, 1, 14, 393, 0, 30],
//     [11, 4, 1, 14, 489, 0, 18],
//     [11, 4, 1, 19, 431, 0, 83],
//     [11, 4, 1, 19, 495, 0, 70],
//     [11, 4, 1, 20, 342, 0, 93],
//     [11, 4, 1, 20, 440, 0, 43],
//     [11, 4, 1, 20, 441, 0, 23],
//     [11, 4, 2, 10, 192, 0, 147],
//     [11, 4, 2, 10, 193, 0, 61],
//     [11, 4, 2, 10, 195, 0, 36],
//     [11, 4, 3, 34, 800, 0, 9],
//     [11, 4, 3, 35, 665, 0, 13],
//     [11, 4, 3, 35, 812, 0, 10],
//     [11, 4, 3, 35, 813, 0, 10],
//     [11, 4, 3, 37, 853, 0, 12],
//     [11, 4, 3, 38, 893, 0, 9],
//     [11, 4, 3, 38, 900, 0, 53],
//     [11, 4, 3, 38, 911, 0, 7],
//     [11, 4, 3, 39, 671, 0, 15],
//     [11, 4, 3, 39, 914, 0, 15],
//     [11, 4, 3, 39, 916, 0, 123],
//     [11, 4, 3, 39, 928, 0, 5],
//     [11, 4, 3, 41, 949, 0, 15],
//     [11, 4, 3, 42, 1493, 0, 6],
//     [11, 4, 3, 43, 965, 0, 15],
//     [11, 4, 3, 115, 1517, 0, 131],
//     [11, 4, 3, 121, 1832, 0, 48],
//     [11, 4, 4, 56, 637, 0, 70],
//     [11, 4, 4, 67, 516, 0, 5],
//     [11, 4, 4, 67, 1701, 0, 14],
//     [11, 4, 4, 120, 2843, 0, 20],
//     [11, 4, 5, 1, 1566, 0, 21],
//     [11, 4, 5, 7, 1595, 0, 6],
//     [11, 4, 5, 7, 2283, 0, 11],
//     [11, 4, 5, 7, 2981, 0, 110],
//     [11, 4, 5, 7, 2985, 0, 927],
//     [11, 4, 5, 7, 2991, 0, 142],
//     [11, 4, 5, 126, 535, 0, 15],
//     [11, 4, 5, 126, 541, 0, 10],
//     [11, 4, 5, 126, 986, 0, 20],
//     [11, 4, 5, 126, 1641, 0, 23],
//     [11, 4, 5, 126, 1647, 0, 18],
//     [11, 4, 5, 126, 2307, 0, 27],
//     [11, 4, 5, 128, 541, 0, 12],
//     [11, 4, 5, 128, 2308, 0, 12],
//     [11, 4, 5, 128, 2395, 0, 37],
//     [11, 4, 5, 128, 2401, 0, 21],
//     [11, 4, 5, 134, 2241, 0, 15],
//     [11, 4, 5, 134, 2283, 0, 512],
//     [11, 4, 5, 142, 1703, 0, 47],
//     [11, 4, 6, 98, 1150, 0, 39],
//     [11, 4, 6, 98, 1469, 0, 10],
//     [11, 4, 6, 106, 1431, 0, 30],
//     [11, 4, 6, 106, 2293, 0, 5],
//     [11, 4, 6, 106, 2773, 0, 113],
//     [11, 4, 6, 108, 1429, 0, 33],
//     [11, 4, 6, 113, 1575, 0, 8],
//     [11, 4, 6, 116, 979, 0, 148],
//     [11, 4, 6, 116, 1428, 0, 16],
//     [11, 4, 6, 116, 1429, 0, 23],
//     [11, 4, 6, 116, 2906, 0, 12],
//     [11, 4, 6, 120, 2843, 0, 27],
//     [11, 4, 6, 135, 1747, 0, 31],
//     [11, 4, 6, 135, 1760, 0, 49],
//     [11, 4, 6, 135, 1780, 0, 10],
//     [11, 4, 6, 135, 1781, 0, 11],
//     [11, 4, 6, 135, 1790, 0, 26],
//     [11, 4, 6, 135, 1819, 0, 3],
//     [11, 4, 6, 141, 2643, 0, 10],
//     [11, 4, 6, 155, 672, 0, 7],
//     [11, 4, 6, 155, 1014, 0, 30],
//     [11, 4, 6, 155, 1262, 0, 9],
//     [11, 4, 6, 155, 2589, 0, 49],
//     [11, 4, 6, 167, 1014, 0, 20],
//     [11, 4, 6, 167, 2498, 0, 82],
//     [11, 4, 6, 167, 2500, 0, 142],
//     [11, 4, 6, 167, 2872, 0, 10],
//     [11, 4, 6, 167, 2873, 0, 10],
//     [11, 4, 8, 87, 699, 1, 8],
//     [11, 4, 8, 87, 700, 1, 13],
//     [11, 4, 8, 87, 1109, 1, 3],
//     [11, 4, 8, 93, 1169, 0, 19],
//     [11, 4, 8, 94, 2067, 0, 13],
//     [11, 4, 8, 100, 1326, 0, 8],
//     [11, 4, 8, 100, 1338, 0, 452],
//     [11, 4, 8, 100, 1345, 0, 50],
//     [11, 4, 8, 100, 1376, 0, 7],
//     [11, 4, 8, 103, 1326, 0, 40],
//     [11, 4, 8, 103, 1327, 0, 65],
//     [11, 4, 8, 110, 1532, 1, 8],
//     [11, 4, 8, 110, 1535, 1, 10],
//     [11, 4, 8, 110, 2924, 1, 4],
//     [11, 4, 8, 111, 4, 1, 3],
//     [11, 4, 8, 111, 1595, 1, 5],
//     [11, 4, 8, 111, 1596, 1, 5],
//     [11, 4, 8, 111, 1597, 1, 13],
//     [11, 4, 8, 111, 1599, 1, 4],
//     [11, 4, 8, 111, 1603, 1, 11],
//     [11, 4, 8, 111, 1604, 1, 10],
//     [11, 4, 8, 111, 2701, 1, 25],
//     [11, 4, 8, 117, 1947, 1, 23],
//     [11, 4, 8, 117, 2153, 1, 28],
//     [11, 4, 8, 117, 2789, 1, 10],
//     [11, 4, 8, 150, 2575, 0, 19],
//     [11, 4, 8, 154, 2687, 0, 17],
//     [11, 4, 8, 154, 2919, 0, 25],
//     [11, 4, 9, 49, 1007, 0, 90],
//     [11, 4, 9, 49, 1026, 0, 90],
//     [11, 4, 9, 132, 2129, 0, 15],
//     [11, 4, 9, 132, 2230, 0, 559],
//     [11, 4, 9, 156, 2665, 0, 307],
//     [11, 4, 9, 160, 2740, 0, 32],
//     [11, 4, 10, 12, 2652, 1, 6],
//     [11, 4, 11, 88, 1169, 0, 32],
//     [11, 4, 11, 88, 1207, 0, 5],
//     [11, 4, 11, 89, 1176, 0, 9],
//     [11, 4, 11, 89, 1207, 0, 21],
//     [11, 4, 11, 89, 2730, 0, 7],
//     [11, 4, 11, 96, 1114, 0, 15],
//     [11, 4, 11, 96, 1169, 0, 14],
//     [11, 4, 11, 96, 1235, 0, 84],
//     [11, 4, 11, 96, 1240, 0, 15],
//     [11, 4, 11, 96, 2442, 0, 60],
//     [11, 4, 11, 105, 1455, 0, 109],
//     [11, 4, 11, 109, 1508, 0, 123],
//     [11, 4, 11, 123, 2113, 0, 10],
//     [11, 4, 11, 160, 2740, 0, 10],
//     [11, 4, 11, 162, 1935, 1, 5],
//     [11, 4, 11, 162, 1954, 1, 15],
//     [11, 4, 11, 162, 1958, 1, 8],
//     [11, 4, 11, 162, 1960, 1, 33],
//     [11, 4, 11, 162, 1973, 1, 9],
//     [11, 4, 11, 162, 2043, 1, 81],
//     [11, 4, 11, 162, 2289, 1, 10],
//     [11, 4, 11, 162, 2798, 1, 62],
//     [11, 4, 11, 162, 2848, 1, 9],
//     [1, 0, 1, 20, 498, 0, 16],
//     [1, 0, 5, 7, 161, 0, 17],
//     [1, 0, 5, 126, 530, 0, 6],
//     [1, 1, 0, 133, 123, 0, 11],
//     [1, 1, 0, 133, 2233, 0, 38],
//     [1, 1, 1, 13, 334, 0, 20],
//     [1, 1, 1, 13, 487, 0, 15],
//     [1, 1, 1, 13, 2798, 0, 5],
//     [1, 1, 1, 14, 386, 0, 83],
//     [1, 1, 1, 16, 396, 1, 15],
//     [1, 1, 1, 19, 321, 0, 61],
//     [1, 1, 1, 19, 460, 0, 13],
//     [1, 1, 1, 19, 465, 0, 18],
//     [1, 1, 1, 20, 498, 0, 106],
//     [1, 1, 2, 112, 194, 0, 69],
//     [1, 1, 2, 140, 301, 0, 9],
//     [1, 1, 3, 35, 812, 0, 31],
//     [1, 1, 3, 36, 726, 0, 14],
//     [1, 1, 3, 36, 823, 0, 83],
//     [1, 1, 3, 36, 2240, 0, 9],
//     [1, 1, 3, 37, 748, 0, 27],
//     [1, 1, 3, 37, 853, 0, 93],
//     [1, 1, 3, 37, 886, 0, 7],
//     [1, 1, 3, 40, 940, 0, 8],
//     [1, 1, 3, 42, 961, 0, 17],
//     [1, 1, 4, 54, 274, 0, 5],
//     [1, 1, 4, 54, 2761, 0, 13],
//     [1, 1, 4, 59, 1078, 0, 7],
//     [1, 1, 4, 59, 2364, 0, 10],
//     [1, 1, 4, 62, 1587, 0, 9],
//     [1, 1, 4, 66, 1894, 0, 10],
//     [1, 1, 4, 66, 1905, 0, 28],
//     [1, 1, 4, 66, 1908, 0, 25],
//     [1, 1, 4, 66, 1917, 0, 8],
//     [1, 1, 4, 67, 516, 0, 5],
//     [1, 1, 4, 72, 113, 0, 10],
//     [1, 1, 4, 72, 1711, 0, 4],
//     [1, 1, 4, 75, 548, 0, 7],
//     [1, 1, 5, 1, 1585, 0, 4],
//     [1, 1, 5, 1, 2862, 0, 4],
//     [1, 1, 5, 2, 2150, 0, 32],
//     [1, 1, 5, 4, 2985, 0, 25],
//     [1, 1, 5, 5, 2935, 0, 20],
//     [1, 1, 5, 7, 161, 0, 2651],
//     [1, 1, 5, 7, 162, 0, 285],
//     [1, 1, 5, 7, 2936, 0, 7],
//     [1, 1, 5, 7, 2985, 0, 151],
//     [1, 1, 5, 7, 2991, 0, 53],
//     [1, 1, 5, 128, 1029, 0, 5],
//     [1, 1, 5, 128, 1041, 0, 5],
//     [1, 1, 5, 128, 1045, 0, 5],
//     [1, 1, 5, 128, 2395, 0, 31],
//     [1, 1, 5, 128, 2401, 0, 6],
//     [1, 1, 5, 131, 1824, 0, 26],
//     [1, 1, 5, 134, 2283, 0, 21],
//     [1, 1, 5, 145, 1615, 0, 67],
//     [1, 1, 5, 145, 1883, 0, 15],
//     [1, 1, 5, 145, 2944, 0, 6],
//     [1, 1, 5, 146, 2410, 0, 75],
//     [1, 1, 6, 101, 2334, 0, 25],
//     [1, 1, 6, 114, 1905, 0, 10],
//     [1, 1, 6, 116, 266, 0, 4],
//     [1, 1, 6, 125, 789, 0, 15],
//     [1, 1, 6, 155, 2674, 0, 126],
//     [1, 1, 6, 167, 2356, 0, 24],
//     [1, 1, 6, 167, 2467, 0, 10],
//     [1, 1, 8, 44, 860, 1, 7],
//     [1, 1, 8, 87, 232, 1, 8],
//     [1, 1, 8, 87, 236, 1, 33],
//     [1, 1, 8, 87, 1343, 1, 11],
//     [1, 1, 8, 93, 1201, 0, 6],
//     [1, 1, 8, 97, 103, 0, 7],
//     [1, 1, 8, 100, 1338, 0, 330],
//     [1, 1, 8, 103, 1326, 0, 4],
//     [1, 1, 8, 103, 1327, 0, 52],
//     [1, 1, 8, 103, 1382, 0, 7],
//     [1, 1, 8, 110, 1530, 1, 3],
//     [1, 1, 8, 110, 1533, 1, 4],
//     [1, 1, 8, 110, 1605, 1, 8],
//     [1, 1, 8, 110, 2923, 1, 5],
//     [1, 1, 8, 117, 1622, 1, 8],
//     [1, 1, 8, 117, 1842, 1, 52],
//     [1, 1, 8, 117, 1861, 1, 9],
//     [1, 1, 8, 117, 1950, 1, 15],
//     [1, 1, 8, 164, 1976, 1, 9],
//     [1, 1, 8, 164, 2016, 1, 2],
//     [1, 1, 8, 164, 2910, 1, 13],
//     [1, 1, 9, 132, 349, 0, 1209],
//     [1, 1, 9, 132, 2230, 0, 215],
//     [1, 1, 9, 132, 2379, 0, 15],
//     [1, 1, 9, 156, 2253, 0, 40],
//     [1, 1, 9, 156, 2665, 0, 320],
//     [1, 1, 9, 160, 2740, 0, 100],
//     [1, 1, 10, 77, 2636, 1, 6],
//     [1, 1, 11, 96, 1240, 0, 116],
//     [1, 1, 11, 105, 1242, 0, 19],
//     [1, 1, 11, 105, 1455, 0, 44],
//     [1, 1, 11, 105, 2740, 0, 7],
//     [1, 1, 11, 109, 1508, 0, 279],
//     [1, 1, 11, 162, 1935, 1, 45],
//     [1, 1, 11, 162, 1958, 1, 50],
//     [1, 1, 11, 162, 1960, 1, 89],
//     [1, 1, 11, 162, 1964, 1, 4],
//     [1, 1, 11, 162, 1969, 1, 6],
//     [1, 1, 11, 162, 1973, 1, 12],
//     [1, 1, 11, 162, 1980, 1, 17],
//     [1, 1, 11, 162, 2272, 1, 6],
//     [1, 1, 11, 162, 2275, 1, 16],
//     [1, 1, 11, 162, 2798, 1, 47],
//     [1, 1, 11, 162, 2826, 1, 12],
//     [1, 1, 11, 162, 2831, 1, 26],
//     [1, 2, 0, 9, 120, 0, 28],
//     [1, 2, 0, 133, 123, 0, 8],
//     [1, 2, 0, 133, 1623, 0, 17],
//     [1, 2, 0, 133, 2233, 0, 111],
//     [1, 2, 1, 13, 475, 0, 19],
//     [1, 2, 1, 14, 334, 0, 16],
//     [1, 2, 1, 14, 386, 0, 58],
//     [1, 2, 1, 14, 489, 0, 20],
//     [1, 2, 1, 19, 321, 0, 126],
//     [1, 2, 1, 19, 465, 0, 27],
//     [1, 2, 2, 47, 2780, 0, 25],
//     [1, 2, 2, 112, 194, 0, 153],
//     [1, 2, 2, 140, 2212, 0, 13],
//     [1, 2, 3, 33, 2186, 0, 8],
//     [1, 2, 3, 34, 800, 0, 6],
//     [1, 2, 3, 34, 801, 0, 10],
//     [1, 2, 3, 34, 807, 0, 172],
//     [1, 2, 3, 34, 808, 0, 5],
//     [1, 2, 3, 35, 812, 0, 115],
//     [1, 2, 3, 36, 823, 0, 76],
//     [1, 2, 3, 37, 750, 0, 15],
//     [1, 2, 3, 37, 853, 0, 122],
//     [1, 2, 3, 37, 854, 0, 6],
//     [1, 2, 3, 37, 861, 0, 7],
//     [1, 2, 3, 37, 870, 0, 14],
//     [1, 2, 3, 37, 882, 0, 5],
//     [1, 2, 3, 37, 886, 0, 4],
//     [1, 2, 3, 37, 2188, 0, 18],
//     [1, 2, 3, 39, 870, 0, 3],
//     [1, 2, 3, 40, 940, 0, 4],
//     [1, 2, 3, 41, 949, 0, 16],
//     [1, 2, 4, 56, 1399, 0, 115],
//     [1, 2, 4, 57, 2905, 0, 485],
//     [1, 2, 4, 66, 257, 0, 2],
//     [1, 2, 4, 67, 516, 0, 5],
//     [1, 2, 4, 70, 517, 0, 6],
//     [1, 2, 5, 2, 1520, 0, 7],
//     [1, 2, 5, 2, 2150, 0, 87],
//     [1, 2, 5, 5, 2935, 0, 16],
//     [1, 2, 5, 7, 161, 0, 8187],
//     [1, 2, 5, 7, 2126, 0, 10],
//     [1, 2, 5, 7, 2985, 0, 267],
//     [1, 2, 5, 7, 2991, 0, 27],
//     [1, 2, 5, 126, 541, 0, 21],
//     [1, 2, 5, 126, 1647, 0, 10],
//     [1, 2, 5, 128, 2395, 0, 18],
//     [1, 2, 5, 128, 2401, 0, 15],
//     [1, 2, 5, 131, 1824, 0, 5],
//     [1, 2, 5, 131, 1825, 0, 3],
//     [1, 2, 5, 134, 2283, 0, 17],
//     [1, 2, 5, 138, 1631, 1, 13],
//     [1, 2, 5, 138, 2242, 1, 8],
//     [1, 2, 5, 138, 2243, 1, 11],
//     [1, 2, 5, 144, 1693, 0, 29],
//     [1, 2, 5, 145, 2944, 0, 44],
//     [1, 2, 5, 146, 2410, 0, 122],
//     [1, 2, 6, 30, 164, 0, 186],
//     [1, 2, 6, 30, 595, 0, 63],
//     [1, 2, 6, 30, 596, 0, 441],
//     [1, 2, 6, 30, 605, 0, 27],
//     [1, 2, 6, 31, 165, 0, 20],
//     [1, 2, 6, 31, 563, 0, 31],
//     [1, 2, 6, 31, 577, 0, 31],
//     [1, 2, 6, 31, 578, 0, 15],
//     [1, 2, 6, 31, 598, 0, 17],
//     [1, 2, 6, 31, 604, 0, 52],
//     [1, 2, 6, 31, 1732, 0, 11],
//     [1, 2, 6, 31, 2194, 0, 58],
//     [1, 2, 6, 106, 2467, 0, 72],
//     [1, 2, 6, 113, 1528, 0, 7],
//     [1, 2, 6, 113, 2018, 0, 23],
//     [1, 2, 6, 116, 270, 0, 51],
//     [1, 2, 6, 116, 1683, 0, 10],
//     [1, 2, 6, 155, 676, 0, 17],
//     [1, 2, 6, 167, 1620, 0, 61],
//     [1, 2, 6, 167, 2607, 0, 28],
//     [1, 2, 8, 87, 232, 1, 8],
//     [1, 2, 8, 87, 236, 1, 5],
//     [1, 2, 8, 93, 1169, 0, 4],
//     [1, 2, 8, 93, 1176, 0, 13],
//     [1, 2, 8, 93, 1181, 0, 5],
//     [1, 2, 8, 93, 1272, 0, 15],
//     [1, 2, 8, 97, 1164, 0, 11],
//     [1, 2, 8, 97, 2964, 0, 13],
//     [1, 2, 8, 99, 1333, 0, 10],
//     [1, 2, 8, 100, 1327, 0, 11],
//     [1, 2, 8, 100, 1338, 0, 260],
//     [1, 2, 8, 103, 1326, 0, 22],
//     [1, 2, 8, 103, 1327, 0, 29],
//     [1, 2, 8, 103, 1382, 0, 8],
//     [1, 2, 8, 117, 151, 1, 8],
//     [1, 2, 8, 117, 1861, 1, 4],
//     [1, 2, 8, 117, 1980, 1, 12],
//     [1, 2, 8, 117, 2798, 1, 3],
//     [1, 2, 8, 150, 2516, 0, 10],
//     [1, 2, 8, 154, 1706, 0, 20],
//     [1, 2, 8, 154, 2918, 0, 11],
//     [1, 2, 8, 154, 2922, 0, 22],
//     [1, 2, 8, 164, 2910, 1, 6],
//     [1, 2, 9, 132, 173, 0, 36],
//     [1, 2, 9, 132, 349, 0, 1171],
//     [1, 2, 9, 132, 2230, 0, 331],
//     [1, 2, 9, 156, 1497, 0, 7],
//     [1, 2, 9, 156, 2665, 0, 562],
//     [1, 2, 9, 160, 2740, 0, 90],
//     [1, 2, 11, 96, 1236, 0, 17],
//     [1, 2, 11, 96, 1237, 0, 30],
//     [1, 2, 11, 96, 1240, 0, 57],
//     [1, 2, 11, 105, 1455, 0, 76],
//     [1, 2, 11, 105, 2256, 0, 4],
//     [1, 2, 11, 105, 2740, 0, 22],
//     [1, 2, 11, 109, 1508, 0, 309],
//     [1, 2, 11, 162, 1708, 1, 5],
//     [1, 2, 11, 162, 1935, 1, 4],
//     [1, 2, 11, 162, 1960, 1, 79],
//     [1, 2, 11, 162, 1981, 1, 14],
//     [1, 2, 11, 162, 1983, 1, 16],
//     [1, 2, 11, 162, 2042, 1, 31],
//     [1, 2, 11, 162, 2798, 1, 13],
//     [1, 2, 11, 162, 2800, 1, 13],
//     [1, 2, 11, 162, 2828, 1, 7],
//     [1, 3, 1, 14, 334, 0, 20],
//     [1, 3, 1, 14, 489, 0, 11],
//     [1, 3, 1, 19, 321, 0, 52],
//     [1, 3, 1, 19, 433, 0, 10],
//     [1, 3, 1, 19, 460, 0, 10],
//     [1, 3, 1, 19, 465, 0, 22],
//     [1, 3, 1, 19, 466, 0, 148],
//     [1, 3, 1, 20, 498, 0, 69],
//     [1, 3, 2, 47, 2780, 0, 8],
//     [1, 3, 2, 112, 194, 0, 69],
//     [1, 3, 3, 34, 807, 0, 27],
//     [1, 3, 3, 35, 812, 0, 146],
//     [1, 3, 3, 36, 823, 0, 8],
//     [1, 3, 3, 38, 893, 0, 81],
//     [1, 3, 3, 38, 901, 0, 10],
//     [1, 3, 3, 38, 905, 0, 8],
//     [1, 3, 3, 38, 909, 0, 5],
//     [1, 3, 3, 38, 977, 0, 7],
//     [1, 3, 3, 39, 916, 0, 4],
//     [1, 3, 3, 39, 936, 0, 25],
//     [1, 3, 3, 42, 674, 0, 14],
//     [1, 3, 4, 60, 2670, 0, 10],
//     [1, 3, 4, 74, 2516, 0, 16],
//     [1, 3, 4, 84, 256, 0, 25],
//     [1, 3, 4, 85, 2978, 0, 20],
//     [1, 3, 5, 2, 2150, 0, 66],
//     [1, 3, 5, 5, 2935, 0, 5],
//     [1, 3, 5, 7, 161, 0, 2248],
//     [1, 3, 5, 7, 2985, 0, 28],
//     [1, 3, 5, 7, 2991, 0, 26],
//     [1, 3, 5, 126, 261, 0, 20],
//     [1, 3, 5, 127, 2134, 0, 5],
//     [1, 3, 5, 128, 2395, 0, 9],
//     [1, 3, 5, 134, 2283, 0, 21],
//     [1, 3, 5, 146, 2410, 0, 187],
//     [1, 3, 5, 149, 632, 0, 77],
//     [1, 3, 6, 106, 2336, 0, 31],
//     [1, 3, 6, 106, 2404, 0, 7],
//     [1, 3, 6, 106, 2682, 0, 74],
//     [1, 3, 6, 106, 2773, 0, 230],
//     [1, 3, 6, 106, 2777, 0, 57],
//     [1, 3, 6, 106, 2876, 0, 8],
//     [1, 3, 6, 106, 2973, 0, 24],
//     [1, 3, 6, 113, 1547, 0, 5],
//     [1, 3, 6, 114, 1592, 0, 49],
//     [1, 3, 6, 116, 2776, 0, 8],
//     [1, 3, 6, 129, 2630, 0, 15],
//     [1, 3, 6, 135, 1788, 0, 18],
//     [1, 3, 6, 135, 2773, 0, 13],
//     [1, 3, 6, 141, 998, 0, 7],
//     [1, 3, 6, 155, 2716, 0, 5],
//     [1, 3, 6, 167, 1086, 0, 21],
//     [1, 3, 6, 167, 2516, 0, 16],
//     [1, 3, 6, 167, 2599, 0, 9],
//     [1, 3, 6, 167, 2601, 0, 15],
//     [1, 3, 6, 167, 2670, 0, 9],
//     [1, 3, 6, 167, 2978, 0, 20],
//     [1, 3, 8, 87, 223, 1, 6],
//     [1, 3, 8, 87, 232, 1, 9],
//     [1, 3, 8, 87, 694, 1, 6],
//     [1, 3, 8, 99, 1379, 0, 19],
//     [1, 3, 8, 100, 1327, 0, 6],
//     [1, 3, 8, 100, 1338, 0, 138],
//     [1, 3, 8, 100, 1340, 0, 5],
//     [1, 3, 8, 103, 1326, 0, 19],
//     [1, 3, 8, 103, 1327, 0, 26],
//     [1, 3, 8, 117, 1944, 1, 20],
//     [1, 3, 9, 49, 1007, 0, 90],
//     [1, 3, 9, 132, 173, 0, 6],
//     [1, 3, 9, 132, 349, 0, 6680],
//     [1, 3, 9, 132, 2230, 0, 477],
//     [1, 3, 9, 156, 2668, 0, 195],
//     [1, 3, 9, 160, 2740, 0, 30],
//     [1, 3, 11, 89, 1189, 0, 10],
//     [1, 3, 11, 96, 1115, 0, 20],
//     [1, 3, 11, 96, 1194, 0, 24],
//     [1, 3, 11, 96, 1235, 0, 38],
//     [1, 3, 11, 96, 1240, 0, 22],
//     [1, 3, 11, 105, 1455, 0, 28],
//     [1, 3, 11, 109, 1508, 0, 141],
//     [1, 3, 11, 162, 1240, 1, 28],
//     [1, 3, 11, 162, 1935, 1, 4],
//     [1, 3, 11, 162, 1950, 1, 7],
//     [1, 3, 11, 162, 1951, 1, 11],
//     [1, 3, 11, 162, 1952, 1, 10],
//     [1, 3, 11, 162, 2798, 1, 35],
//     [1, 3, 11, 162, 2819, 1, 18],
//     [1, 3, 11, 162, 2825, 1, 23],
//     [1, 3, 11, 162, 2826, 1, 6],
//     [1, 3, 11, 162, 2828, 1, 18],
//     [1, 4, 0, 9, 147, 0, 10],
//     [1, 4, 1, 13, 474, 0, 46],
//     [1, 4, 1, 14, 386, 0, 26],
//     [1, 4, 1, 14, 489, 0, 48],
//     [1, 4, 1, 15, 329, 0, 21],
//     [1, 4, 1, 19, 321, 0, 113],
//     [1, 4, 1, 19, 337, 0, 119],
//     [1, 4, 1, 19, 451, 0, 20],
//     [1, 4, 1, 19, 460, 0, 20],
//     [1, 4, 1, 19, 495, 0, 17],
//     [1, 4, 1, 20, 498, 0, 11],
//     [1, 4, 2, 10, 555, 0, 43],
//     [1, 4, 2, 47, 2780, 0, 106],
//     [1, 4, 2, 112, 194, 0, 50],
//     [1, 4, 2, 112, 1664, 0, 22],
//     [1, 4, 3, 34, 800, 0, 12],
//     [1, 4, 3, 34, 807, 0, 7],
//     [1, 4, 3, 35, 812, 0, 87],
//     [1, 4, 3, 38, 753, 0, 4],
//     [1, 4, 3, 38, 893, 0, 49],
//     [1, 4, 3, 38, 975, 0, 14],
//     [1, 4, 3, 39, 916, 0, 11],
//     [1, 4, 3, 39, 933, 0, 8],
//     [1, 4, 3, 39, 938, 0, 11],
//     [1, 4, 3, 41, 949, 0, 15],
//     [1, 4, 3, 42, 770, 0, 6],
//     [1, 4, 3, 42, 961, 0, 15],
//     [1, 4, 3, 43, 965, 0, 3],
//     [1, 4, 4, 53, 1746, 0, 9],
//     [1, 4, 4, 56, 2327, 0, 6],
//     [1, 4, 4, 74, 2467, 0, 24],
//     [1, 4, 5, 2, 2150, 0, 22],
//     [1, 4, 5, 2, 2854, 0, 15],
//     [1, 4, 5, 5, 2935, 0, 21],
//     [1, 4, 5, 7, 161, 0, 2339],
//     [1, 4, 5, 7, 2985, 0, 20],
//     [1, 4, 5, 7, 2991, 0, 9],
//     [1, 4, 5, 126, 261, 0, 63],
//     [1, 4, 5, 126, 2307, 0, 9],
//     [1, 4, 5, 128, 1633, 0, 29],
//     [1, 4, 5, 134, 2283, 0, 5],
//     [1, 4, 5, 146, 2410, 0, 179],
//     [1, 4, 5, 159, 2838, 1, 20],
//     [1, 4, 6, 31, 1721, 0, 52],
//     [1, 4, 6, 31, 1761, 0, 22],
//     [1, 4, 6, 31, 2258, 0, 7],
//     [1, 4, 6, 31, 2260, 0, 6],
//     [1, 4, 6, 31, 2263, 0, 5],
//     [1, 4, 6, 98, 1147, 0, 36],
//     [1, 4, 6, 98, 1481, 0, 53],
//     [1, 4, 6, 101, 3007, 0, 29],
//     [1, 4, 6, 101, 3009, 0, 23],
//     [1, 4, 6, 106, 1024, 0, 4],
//     [1, 4, 6, 106, 2404, 0, 12],
//     [1, 4, 6, 106, 2773, 0, 97],
//     [1, 4, 6, 106, 2774, 0, 6],
//     [1, 4, 6, 106, 2776, 0, 6],
//     [1, 4, 6, 106, 2777, 0, 58],
//     [1, 4, 6, 114, 1592, 0, 31],
//     [1, 4, 6, 135, 1139, 0, 9],
//     [1, 4, 6, 135, 1744, 0, 27],
//     [1, 4, 6, 135, 1745, 0, 12],
//     [1, 4, 6, 135, 2278, 0, 48],
//     [1, 4, 6, 135, 2280, 0, 25],
//     [1, 4, 6, 167, 102, 0, 217],
//     [1, 4, 6, 167, 1302, 0, 8],
//     [1, 4, 6, 167, 1308, 0, 25],
//     [1, 4, 6, 167, 2338, 0, 185],
//     [1, 4, 6, 167, 2465, 0, 6],
//     [1, 4, 6, 167, 2516, 0, 115],
//     [1, 4, 6, 167, 2536, 0, 92],
//     [1, 4, 6, 167, 2537, 0, 215],
//     [1, 4, 6, 167, 2611, 0, 593],
//     [1, 4, 6, 167, 2614, 0, 128],
//     [1, 4, 8, 87, 214, 1, 8],
//     [1, 4, 8, 87, 218, 1, 9],
//     [1, 4, 8, 87, 236, 1, 5],
//     [1, 4, 8, 93, 1201, 0, 10],
//     [1, 4, 8, 97, 1162, 0, 5],
//     [1, 4, 8, 100, 1338, 0, 204],
//     [1, 4, 8, 100, 1345, 0, 5],
//     [1, 4, 8, 103, 1326, 0, 3],
//     [1, 4, 8, 103, 1327, 0, 15],
//     [1, 4, 8, 111, 1557, 1, 8],
//     [1, 4, 8, 117, 698, 1, 10],
//     [1, 4, 8, 117, 2050, 1, 18],
//     [1, 4, 8, 150, 102, 0, 200],
//     [1, 4, 9, 49, 1009, 0, 301],
//     [1, 4, 9, 132, 349, 0, 6670],
//     [1, 4, 9, 132, 2230, 0, 375],
//     [1, 4, 9, 156, 2669, 0, 226],
//     [1, 4, 9, 160, 2740, 0, 57],
//     [1, 4, 10, 77, 633, 1, 4],
//     [1, 4, 11, 89, 1391, 0, 17],
//     [1, 4, 11, 96, 1235, 0, 19],
//     [1, 4, 11, 96, 1236, 0, 27],
//     [1, 4, 11, 96, 2740, 0, 10],
//     [1, 4, 11, 105, 1451, 0, 37],
//     [1, 4, 11, 105, 1455, 0, 39],
//     [1, 4, 11, 105, 2740, 0, 17],
//     [1, 4, 11, 109, 1508, 0, 219],
//     [1, 4, 11, 162, 1934, 1, 4],
//     [1, 4, 11, 162, 1960, 1, 14],
//     [1, 4, 11, 162, 1973, 1, 2],
//     [1, 4, 11, 162, 1991, 1, 21],
//     [1, 4, 11, 162, 2798, 1, 81],
//     [1, 4, 11, 162, 2802, 1, 11],
//     [1, 4, 11, 162, 2826, 1, 5],
//     [1, 4, 11, 162, 2828, 1, 6],
//     [7, 0, 4, 56, 635, 0, 148],
//     [7, 1, 0, 9, 2663, 0, 58],
//     [7, 1, 0, 133, 123, 0, 61],
//     [7, 1, 1, 13, 372, 0, 111],
//     [7, 1, 1, 13, 376, 0, 21],
//     [7, 1, 1, 13, 395, 0, 20],
//     [7, 1, 1, 13, 488, 0, 13],
//     [7, 1, 1, 14, 386, 0, 122],
//     [7, 1, 1, 16, 184, 1, 36],
//     [7, 1, 1, 19, 482, 0, 87],
//     [7, 1, 1, 20, 440, 0, 196],
//     [7, 1, 1, 22, 451, 1, 35],
//     [7, 1, 1, 22, 497, 1, 28],
//     [7, 1, 1, 24, 2237, 0, 26],
//     [7, 1, 2, 10, 191, 0, 92],
//     [7, 1, 3, 35, 812, 0, 124],
//     [7, 1, 3, 36, 823, 0, 92],
//     [7, 1, 3, 36, 828, 0, 116],
//     [7, 1, 3, 36, 829, 0, 18],
//     [7, 1, 3, 36, 830, 0, 32],
//     [7, 1, 3, 36, 837, 0, 18],
//     [7, 1, 3, 37, 853, 0, 214],
//     [7, 1, 3, 37, 866, 0, 21],
//     [7, 1, 3, 37, 873, 0, 3],
//     [7, 1, 3, 37, 874, 0, 16],
//     [7, 1, 3, 37, 875, 0, 9],
//     [7, 1, 3, 37, 876, 0, 14],
//     [7, 1, 3, 38, 898, 0, 5],
//     [7, 1, 3, 40, 940, 0, 12],
//     [7, 1, 3, 41, 949, 0, 28],
//     [7, 1, 3, 43, 965, 0, 5],
//     [7, 1, 3, 86, 1095, 0, 7],
//     [7, 1, 4, 56, 639, 0, 10],
//     [7, 1, 4, 56, 1111, 0, 15],
//     [7, 1, 4, 57, 3011, 0, 5],
//     [7, 1, 4, 67, 509, 0, 4],
//     [7, 1, 4, 67, 512, 0, 5],
//     [7, 1, 4, 67, 513, 0, 10],
//     [7, 1, 4, 67, 516, 0, 8],
//     [7, 1, 5, 1, 1568, 0, 6],
//     [7, 1, 5, 1, 1630, 0, 7],
//     [7, 1, 5, 3, 73, 0, 4],
//     [7, 1, 5, 3, 88, 0, 4],
//     [7, 1, 5, 7, 2985, 0, 70],
//     [7, 1, 5, 7, 2991, 0, 45],
//     [7, 1, 5, 126, 1441, 0, 40],
//     [7, 1, 5, 128, 1031, 0, 25],
//     [7, 1, 5, 128, 1032, 0, 60],
//     [7, 1, 5, 128, 2395, 0, 56],
//     [7, 1, 5, 128, 2401, 0, 72],
//     [7, 1, 5, 132, 1554, 0, 509],
//     [7, 1, 5, 134, 2281, 0, 3],
//     [7, 1, 5, 134, 2283, 0, 59],
//     [7, 1, 5, 134, 2285, 0, 4],
//     [7, 1, 5, 142, 1703, 0, 36],
//     [7, 1, 5, 146, 2410, 0, 415],
//     [7, 1, 6, 30, 597, 0, 428],
//     [7, 1, 6, 30, 2349, 0, 298],
//     [7, 1, 6, 98, 1150, 0, 7],
//     [7, 1, 6, 108, 270, 0, 7],
//     [7, 1, 6, 108, 2596, 0, 151],
//     [7, 1, 6, 116, 1429, 0, 8],
//     [7, 1, 6, 116, 1614, 0, 5],
//     [7, 1, 6, 116, 1683, 0, 15],
//     [7, 1, 6, 116, 1859, 0, 20],
//     [7, 1, 6, 116, 2424, 0, 4],
//     [7, 1, 6, 116, 2469, 0, 10],
//     [7, 1, 6, 116, 2518, 0, 11],
//     [7, 1, 6, 116, 2546, 0, 6],
//     [7, 1, 6, 120, 1334, 0, 10],
//     [7, 1, 6, 141, 267, 0, 4],
//     [7, 1, 6, 141, 270, 0, 5],
//     [7, 1, 6, 155, 2469, 0, 9],
//     [7, 1, 6, 155, 2518, 0, 4],
//     [7, 1, 6, 167, 2469, 0, 40],
//     [7, 1, 6, 167, 2488, 0, 111],
//     [7, 1, 6, 167, 2518, 0, 5],
//     [7, 1, 6, 167, 2558, 0, 2],
//     [7, 1, 6, 167, 2614, 0, 436],
//     [7, 1, 6, 167, 2621, 0, 4],
//     [7, 1, 8, 26, 526, 1, 6],
//     [7, 1, 8, 44, 204, 1, 12],
//     [7, 1, 8, 44, 697, 1, 23],
//     [7, 1, 8, 87, 206, 1, 10],
//     [7, 1, 8, 87, 217, 1, 7],
//     [7, 1, 8, 87, 236, 1, 20],
//     [7, 1, 8, 87, 239, 1, 6],
//     [7, 1, 8, 87, 681, 1, 6],
//     [7, 1, 8, 87, 719, 1, 4],
//     [7, 1, 8, 92, 1168, 0, 2],
//     [7, 1, 8, 93, 1138, 0, 3],
//     [7, 1, 8, 93, 1176, 0, 23],
//     [7, 1, 8, 93, 1201, 0, 4],
//     [7, 1, 8, 94, 1231, 0, 11],
//     [7, 1, 8, 97, 1120, 0, 6],
//     [7, 1, 8, 97, 1261, 0, 6],
//     [7, 1, 8, 99, 1338, 0, 16],
//     [7, 1, 8, 100, 1317, 0, 8],
//     [7, 1, 8, 100, 1327, 0, 5],
//     [7, 1, 8, 100, 1338, 0, 355],
//     [7, 1, 8, 100, 1345, 0, 41],
//     [7, 1, 8, 100, 1375, 0, 25],
//     [7, 1, 8, 102, 1369, 0, 9],
//     [7, 1, 8, 103, 1316, 0, 5],
//     [7, 1, 8, 103, 1324, 0, 6],
//     [7, 1, 8, 103, 1326, 0, 8],
//     [7, 1, 8, 103, 1327, 0, 78],
//     [7, 1, 8, 103, 1382, 0, 5],
//     [7, 1, 8, 110, 1535, 1, 6],
//     [7, 1, 8, 110, 2910, 1, 18],
//     [7, 1, 8, 117, 154, 1, 5],
//     [7, 1, 8, 117, 424, 1, 15],
//     [7, 1, 8, 117, 699, 1, 4],
//     [7, 1, 8, 117, 713, 1, 36],
//     [7, 1, 8, 117, 1847, 1, 3],
//     [7, 1, 8, 151, 2605, 0, 9],
//     [7, 1, 8, 164, 1976, 1, 2],
//     [7, 1, 8, 164, 2909, 1, 8],
//     [7, 1, 8, 164, 2910, 1, 3],
//     [7, 1, 9, 49, 1007, 0, 85],
//     [7, 1, 9, 132, 2230, 0, 955],
//     [7, 1, 9, 156, 1101, 0, 6],
//     [7, 1, 9, 156, 2665, 0, 319],
//     [7, 1, 9, 160, 2740, 0, 40],
//     [7, 1, 10, 77, 1909, 1, 7],
//     [7, 1, 11, 89, 1208, 0, 11],
//     [7, 1, 11, 89, 1446, 0, 25],
//     [7, 1, 11, 96, 1235, 0, 112],
//     [7, 1, 11, 96, 1240, 0, 24],
//     [7, 1, 11, 96, 1455, 0, 18],
//     [7, 1, 11, 96, 2798, 0, 10],
//     [7, 1, 11, 105, 1455, 0, 32],
//     [7, 1, 11, 105, 2740, 0, 11],
//     [7, 1, 11, 109, 1508, 0, 759],
//     [7, 1, 11, 160, 2740, 0, 10],
//     [7, 1, 11, 162, 1934, 1, 16],
//     [7, 1, 11, 162, 1935, 1, 40],
//     [7, 1, 11, 162, 1958, 1, 21],
//     [7, 1, 11, 162, 1959, 1, 30],
//     [7, 1, 11, 162, 2056, 1, 5],
//     [7, 1, 11, 162, 2123, 1, 6],
//     [7, 1, 11, 162, 2274, 1, 5],
//     [7, 1, 11, 162, 2425, 1, 6],
//     [7, 1, 11, 162, 2429, 1, 35],
//     [7, 1, 11, 162, 2430, 1, 19],
//     [7, 1, 11, 162, 2798, 1, 39],
//     [7, 1, 11, 162, 2816, 1, 7],
//     [7, 1, 11, 162, 2818, 1, 9],
//     [7, 1, 11, 162, 2833, 1, 7],
//     [7, 2, 0, 9, 146, 0, 76],
//     [7, 2, 0, 133, 123, 0, 594],
//     [7, 2, 1, 13, 372, 0, 37],
//     [7, 2, 1, 13, 376, 0, 119],
//     [7, 2, 1, 13, 396, 0, 5],
//     [7, 2, 1, 13, 482, 0, 167],
//     [7, 2, 1, 14, 386, 0, 89],
//     [7, 2, 1, 14, 388, 0, 91],
//     [7, 2, 1, 16, 184, 1, 10],
//     [7, 2, 1, 16, 396, 1, 33],
//     [7, 2, 1, 20, 440, 0, 341],
//     [7, 2, 1, 20, 443, 0, 30],
//     [7, 2, 1, 20, 502, 0, 9],
//     [7, 2, 1, 22, 449, 1, 8],
//     [7, 2, 1, 22, 451, 1, 6],
//     [7, 2, 1, 22, 497, 1, 16],
//     [7, 2, 2, 10, 191, 0, 166],
//     [7, 2, 3, 33, 795, 0, 23],
//     [7, 2, 3, 34, 800, 0, 3],
//     [7, 2, 3, 35, 812, 0, 148],
//     [7, 2, 3, 35, 1006, 0, 5],
//     [7, 2, 3, 36, 823, 0, 273],
//     [7, 2, 3, 36, 828, 0, 267],
//     [7, 2, 3, 36, 829, 0, 17],
//     [7, 2, 3, 36, 837, 0, 140],
//     [7, 2, 3, 36, 1618, 0, 10],
//     [7, 2, 3, 37, 853, 0, 281],
//     [7, 2, 3, 37, 863, 0, 41],
//     [7, 2, 3, 37, 865, 0, 19],
//     [7, 2, 3, 37, 866, 0, 28],
//     [7, 2, 3, 37, 869, 0, 8],
//     [7, 2, 3, 37, 873, 0, 4],
//     [7, 2, 3, 37, 874, 0, 54],
//     [7, 2, 3, 37, 875, 0, 6],
//     [7, 2, 3, 37, 2191, 0, 20],
//     [7, 2, 3, 38, 752, 0, 3],
//     [7, 2, 3, 43, 965, 0, 28],
//     [7, 2, 4, 56, 635, 0, 20],
//     [7, 2, 4, 57, 92, 0, 25],
//     [7, 2, 4, 57, 254, 0, 59],
//     [7, 2, 4, 58, 1221, 0, 2],
//     [7, 2, 4, 65, 48, 0, 28],
//     [7, 2, 4, 67, 509, 0, 17],
//     [7, 2, 4, 67, 516, 0, 7],
//     [7, 2, 4, 74, 2467, 0, 8],
//     [7, 2, 4, 74, 2518, 0, 17],
//     [7, 2, 4, 80, 2769, 0, 7],
//     [7, 2, 4, 84, 257, 0, 3],
//     [7, 2, 4, 84, 259, 0, 5],
//     [7, 2, 4, 104, 1692, 0, 10],
//     [7, 2, 4, 104, 1696, 0, 9],
//     [7, 2, 5, 2, 1519, 0, 7],
//     [7, 2, 5, 7, 2985, 0, 298],
//     [7, 2, 5, 7, 2991, 0, 54],
//     [7, 2, 5, 29, 1527, 0, 27],
//     [7, 2, 5, 128, 1032, 0, 10],
//     [7, 2, 5, 128, 2392, 0, 19],
//     [7, 2, 5, 128, 2395, 0, 48],
//     [7, 2, 5, 128, 2401, 0, 18],
//     [7, 2, 5, 131, 1824, 0, 17],
//     [7, 2, 5, 134, 2283, 0, 29],
//     [7, 2, 5, 142, 1703, 0, 54],
//     [7, 2, 5, 146, 2410, 0, 382],
//     [7, 2, 6, 30, 2563, 0, 8],
//     [7, 2, 6, 57, 92, 0, 18],
//     [7, 2, 6, 98, 1285, 0, 46],
//     [7, 2, 6, 101, 2172, 0, 6],
//     [7, 2, 6, 101, 2515, 0, 5],
//     [7, 2, 6, 101, 2721, 0, 6],
//     [7, 2, 6, 106, 96, 0, 8],
//     [7, 2, 6, 106, 1413, 0, 10],
//     [7, 2, 6, 106, 1496, 0, 25],
//     [7, 2, 6, 106, 2770, 0, 21],
//     [7, 2, 6, 106, 2773, 0, 89],
//     [7, 2, 6, 108, 92, 0, 43],
//     [7, 2, 6, 116, 1580, 0, 34],
//     [7, 2, 6, 116, 2518, 0, 9],
//     [7, 2, 6, 116, 2581, 0, 3],
//     [7, 2, 6, 120, 1334, 0, 24],
//     [7, 2, 6, 135, 1778, 0, 10],
//     [7, 2, 6, 135, 2277, 0, 50],
//     [7, 2, 6, 141, 270, 0, 28],
//     [7, 2, 6, 155, 106, 0, 132],
//     [7, 2, 6, 155, 270, 0, 16],
//     [7, 2, 6, 155, 1221, 0, 2],
//     [7, 2, 6, 155, 2472, 0, 579],
//     [7, 2, 6, 155, 2508, 0, 10],
//     [7, 2, 6, 155, 2516, 0, 16],
//     [7, 2, 6, 155, 2567, 0, 157],
//     [7, 2, 6, 155, 2568, 0, 7],
//     [7, 2, 6, 167, 1293, 0, 5],
//     [7, 2, 6, 167, 2453, 0, 163],
//     [7, 2, 6, 167, 2469, 0, 3],
//     [7, 2, 6, 167, 2494, 0, 44],
//     [7, 2, 6, 167, 2602, 0, 398],
//     [7, 2, 6, 167, 2617, 0, 14],
//     [7, 2, 8, 26, 524, 1, 6],
//     [7, 2, 8, 26, 2785, 1, 80],
//     [7, 2, 8, 87, 241, 1, 10],
//     [7, 2, 8, 93, 1130, 0, 12],
//     [7, 2, 8, 93, 1176, 0, 5],
//     [7, 2, 8, 97, 1162, 0, 6],
//     [7, 2, 8, 100, 1338, 0, 186],
//     [7, 2, 8, 100, 1345, 0, 29],
//     [7, 2, 8, 100, 1375, 0, 21],
//     [7, 2, 8, 102, 1381, 0, 11],
//     [7, 2, 8, 103, 1326, 0, 5],
//     [7, 2, 8, 103, 1327, 0, 24],
//     [7, 2, 8, 110, 1535, 1, 3],
//     [7, 2, 8, 117, 713, 1, 15],
//     [7, 2, 8, 117, 2220, 1, 13],
//     [7, 2, 8, 150, 2594, 0, 67],
//     [7, 2, 8, 163, 1474, 0, 12],
//     [7, 2, 8, 164, 1535, 1, 7],
//     [7, 2, 8, 164, 1968, 1, 7],
//     [7, 2, 8, 164, 1976, 1, 5],
//     [7, 2, 8, 164, 2909, 1, 6],
//     [7, 2, 9, 132, 2230, 0, 865],
//     [7, 2, 9, 156, 685, 0, 17],
//     [7, 2, 9, 156, 2665, 0, 300],
//     [7, 2, 9, 156, 2668, 0, 296],
//     [7, 2, 9, 160, 2740, 0, 69],
//     [7, 2, 11, 89, 586, 0, 35],
//     [7, 2, 11, 89, 1176, 0, 18],
//     [7, 2, 11, 89, 2441, 0, 15],
//     [7, 2, 11, 96, 1203, 0, 24],
//     [7, 2, 11, 96, 1235, 0, 29],
//     [7, 2, 11, 96, 1240, 0, 32],
//     [7, 2, 11, 96, 1274, 0, 14],
//     [7, 2, 11, 105, 1455, 0, 32],
//     [7, 2, 11, 105, 2740, 0, 14],
//     [7, 2, 11, 109, 1508, 0, 650],
//     [7, 2, 11, 124, 2109, 0, 9],
//     [7, 2, 11, 124, 2119, 0, 6],
//     [7, 2, 11, 149, 249, 0, 312],
//     [7, 2, 11, 149, 1450, 0, 30],
//     [7, 2, 11, 149, 2045, 0, 25],
//     [7, 2, 11, 162, 1958, 1, 43],
//     [7, 2, 11, 162, 1960, 1, 13],
//     [7, 2, 11, 162, 1962, 1, 13],
//     [7, 2, 11, 162, 2023, 1, 11],
//     [7, 2, 11, 162, 2798, 1, 81],
//     [7, 2, 11, 162, 2818, 1, 15],
//     [7, 2, 11, 162, 2833, 1, 6],
//     [7, 3, 0, 133, 123, 0, 53],
//     [7, 3, 0, 133, 280, 0, 154],
//     [7, 3, 1, 13, 376, 0, 75],
//     [7, 3, 1, 14, 386, 0, 32],
//     [7, 3, 1, 14, 388, 0, 7],
//     [7, 3, 1, 16, 396, 1, 15],
//     [7, 3, 1, 19, 435, 0, 18],
//     [7, 3, 1, 19, 482, 0, 85],
//     [7, 3, 1, 19, 497, 0, 16],
//     [7, 3, 1, 20, 440, 0, 309],
//     [7, 3, 1, 20, 441, 0, 65],
//     [7, 3, 1, 20, 443, 0, 12],
//     [7, 3, 1, 20, 494, 0, 35],
//     [7, 3, 1, 20, 498, 0, 15],
//     [7, 3, 1, 24, 2237, 0, 17],
//     [7, 3, 2, 10, 191, 0, 107],
//     [7, 3, 3, 34, 798, 0, 6],
//     [7, 3, 3, 34, 800, 0, 23],
//     [7, 3, 3, 34, 809, 0, 9],
//     [7, 3, 3, 35, 742, 0, 3],
//     [7, 3, 3, 35, 812, 0, 171],
//     [7, 3, 3, 35, 1006, 0, 4],
//     [7, 3, 3, 37, 853, 0, 18],
//     [7, 3, 3, 38, 670, 0, 17],
//     [7, 3, 3, 38, 893, 0, 41],
//     [7, 3, 3, 38, 898, 0, 5],
//     [7, 3, 3, 38, 911, 0, 15],
//     [7, 3, 3, 38, 913, 0, 11],
//     [7, 3, 3, 39, 760, 0, 20],
//     [7, 3, 3, 39, 916, 0, 146],
//     [7, 3, 3, 39, 928, 0, 27],
//     [7, 3, 3, 39, 935, 0, 6],
//     [7, 3, 3, 39, 939, 0, 20],
//     [7, 3, 3, 42, 964, 0, 10],
//     [7, 3, 3, 43, 965, 0, 72],
//     [7, 3, 3, 86, 1095, 0, 69],
//     [7, 3, 4, 56, 635, 0, 81],
//     [7, 3, 4, 56, 2423, 0, 40],
//     [7, 3, 4, 64, 94, 0, 4],
//     [7, 3, 4, 64, 1683, 0, 4],
//     [7, 3, 4, 64, 2423, 0, 8],
//     [7, 3, 4, 65, 2972, 0, 8],
//     [7, 3, 4, 67, 516, 0, 10],
//     [7, 3, 4, 70, 2633, 0, 20],
//     [7, 3, 4, 78, 2940, 0, 9],
//     [7, 3, 4, 82, 2970, 0, 7],
//     [7, 3, 4, 165, 2863, 0, 10],
//     [7, 3, 5, 1, 1566, 0, 7],
//     [7, 3, 5, 1, 1568, 0, 20],
//     [7, 3, 5, 2, 1389, 0, 16],
//     [7, 3, 5, 3, 73, 0, 7],
//     [7, 3, 5, 4, 2991, 0, 8],
//     [7, 3, 5, 7, 2930, 1, 44],
//     [7, 3, 5, 7, 2981, 0, 25],
//     [7, 3, 5, 7, 2985, 0, 467],
//     [7, 3, 5, 7, 2991, 0, 57],
//     [7, 3, 5, 29, 1527, 0, 90],
//     [7, 3, 5, 128, 2392, 0, 7],
//     [7, 3, 5, 128, 2395, 0, 5],
//     [7, 3, 5, 128, 2401, 0, 10],
//     [7, 3, 5, 134, 2283, 0, 153],
//     [7, 3, 5, 142, 1703, 0, 36],
//     [7, 3, 5, 146, 2410, 0, 198],
//     [7, 3, 6, 31, 36, 0, 8],
//     [7, 3, 6, 31, 614, 0, 10],
//     [7, 3, 6, 31, 619, 0, 14],
//     [7, 3, 6, 31, 620, 0, 10],
//     [7, 3, 6, 31, 2260, 0, 11],
//     [7, 3, 6, 98, 1153, 0, 10],
//     [7, 3, 6, 101, 2170, 0, 15],
//     [7, 3, 6, 108, 277, 0, 8],
//     [7, 3, 6, 113, 1574, 0, 7],
//     [7, 3, 6, 113, 2885, 0, 5],
//     [7, 3, 6, 114, 1586, 0, 10],
//     [7, 3, 6, 114, 1588, 0, 15],
//     [7, 3, 6, 114, 1591, 0, 39],
//     [7, 3, 6, 116, 270, 0, 60],
//     [7, 3, 6, 116, 279, 0, 12],
//     [7, 3, 6, 116, 1679, 0, 7],
//     [7, 3, 6, 116, 1683, 0, 17],
//     [7, 3, 6, 116, 2508, 0, 14],
//     [7, 3, 6, 135, 614, 0, 19],
//     [7, 3, 6, 135, 1795, 0, 11],
//     [7, 3, 6, 135, 1796, 0, 31],
//     [7, 3, 6, 135, 2066, 0, 20],
//     [7, 3, 6, 135, 2070, 0, 5],
//     [7, 3, 6, 141, 40, 0, 134],
//     [7, 3, 6, 155, 270, 0, 4],
//     [7, 3, 6, 155, 2555, 0, 7],
//     [7, 3, 6, 155, 2560, 0, 4],
//     [7, 3, 6, 167, 2367, 0, 21],
//     [7, 3, 8, 87, 236, 1, 25],
//     [7, 3, 8, 87, 242, 1, 7],
//     [7, 3, 8, 90, 1117, 0, 18],
//     [7, 3, 8, 97, 1259, 0, 16],
//     [7, 3, 8, 97, 1278, 0, 7],
//     [7, 3, 8, 97, 1284, 0, 10],
//     [7, 3, 8, 100, 1338, 0, 300],
//     [7, 3, 8, 100, 1345, 0, 51],
//     [7, 3, 8, 100, 1375, 0, 17],
//     [7, 3, 8, 103, 1324, 0, 5],
//     [7, 3, 8, 103, 1326, 0, 20],
//     [7, 3, 8, 103, 1327, 0, 43],
//     [7, 3, 8, 110, 1535, 1, 43],
//     [7, 3, 8, 110, 1987, 1, 6],
//     [7, 3, 8, 111, 1557, 1, 8],
//     [7, 3, 8, 117, 424, 1, 10],
//     [7, 3, 8, 164, 1538, 1, 5],
//     [7, 3, 8, 164, 2909, 1, 11],
//     [7, 3, 9, 132, 2230, 0, 727],
//     [7, 3, 9, 156, 2665, 0, 307],
//     [7, 3, 9, 160, 2740, 0, 45],
//     [7, 3, 10, 77, 2650, 1, 11],
//     [7, 3, 11, 88, 1169, 0, 7],
//     [7, 3, 11, 96, 1235, 0, 133],
//     [7, 3, 11, 96, 1236, 0, 55],
//     [7, 3, 11, 105, 209, 0, 17],
//     [7, 3, 11, 105, 1235, 0, 40],
//     [7, 3, 11, 105, 1287, 0, 10],
//     [7, 3, 11, 105, 1449, 0, 15],
//     [7, 3, 11, 105, 1450, 0, 31],
//     [7, 3, 11, 105, 1455, 0, 196],
//     [7, 3, 11, 109, 1508, 0, 268],
//     [7, 3, 11, 123, 2115, 0, 7],
//     [7, 3, 11, 149, 2115, 0, 3],
//     [7, 3, 11, 160, 2740, 0, 27],
//     [7, 3, 11, 162, 1920, 1, 10],
//     [7, 3, 11, 162, 1934, 1, 30],
//     [7, 3, 11, 162, 1938, 1, 8],
//     [7, 3, 11, 162, 1957, 1, 13],
//     [7, 3, 11, 162, 1960, 1, 22],
//     [7, 3, 11, 162, 1969, 1, 10],
//     [7, 3, 11, 162, 2022, 1, 34],
//     [7, 3, 11, 162, 2023, 1, 23],
//     [7, 3, 11, 162, 2052, 1, 35],
//     [7, 3, 11, 162, 2798, 1, 97],
//     [7, 3, 11, 162, 2818, 1, 12],
//     [7, 3, 11, 162, 2833, 1, 10],
//     [7, 4, 0, 9, 142, 0, 116],
//     [7, 4, 0, 133, 123, 0, 45],
//     [7, 4, 1, 13, 376, 0, 86],
//     [7, 4, 1, 13, 396, 0, 16],
//     [7, 4, 1, 13, 414, 0, 25],
//     [7, 4, 1, 14, 372, 0, 65],
//     [7, 4, 1, 14, 386, 0, 125],
//     [7, 4, 1, 19, 482, 0, 149],
//     [7, 4, 1, 19, 497, 0, 57],
//     [7, 4, 1, 20, 435, 0, 59],
//     [7, 4, 1, 20, 440, 0, 165],
//     [7, 4, 1, 20, 443, 0, 9],
//     [7, 4, 1, 20, 494, 0, 16],
//     [7, 4, 2, 10, 191, 0, 133],
//     [7, 4, 3, 34, 717, 0, 17],
//     [7, 4, 3, 34, 800, 0, 43],
//     [7, 4, 3, 35, 812, 0, 194],
//     [7, 4, 3, 35, 818, 0, 14],
//     [7, 4, 3, 35, 1006, 0, 30],
//     [7, 4, 3, 37, 885, 0, 18],
//     [7, 4, 3, 38, 752, 0, 22],
//     [7, 4, 3, 38, 893, 0, 12],
//     [7, 4, 3, 38, 898, 0, 7],
//     [7, 4, 3, 38, 913, 0, 34],
//     [7, 4, 3, 38, 2738, 0, 5],
//     [7, 4, 3, 39, 757, 0, 4],
//     [7, 4, 3, 39, 787, 0, 6],
//     [7, 4, 3, 39, 916, 0, 171],
//     [7, 4, 3, 39, 920, 0, 5],
//     [7, 4, 3, 39, 928, 0, 12],
//     [7, 4, 3, 39, 935, 0, 26],
//     [7, 4, 3, 39, 939, 0, 7],
//     [7, 4, 3, 43, 965, 0, 72],
//     [7, 4, 3, 86, 1095, 0, 44],
//     [7, 4, 4, 56, 633, 0, 10],
//     [7, 4, 4, 59, 1332, 0, 9],
//     [7, 4, 4, 66, 1897, 0, 5],
//     [7, 4, 4, 66, 1908, 0, 5],
//     [7, 4, 4, 72, 1814, 0, 32],
//     [7, 4, 4, 78, 1314, 0, 20],
//     [7, 4, 4, 78, 1360, 0, 139],
//     [7, 4, 4, 81, 1360, 0, 18],
//     [7, 4, 4, 122, 1546, 0, 10],
//     [7, 4, 5, 1, 2161, 0, 17],
//     [7, 4, 5, 3, 73, 0, 21],
//     [7, 4, 5, 3, 1555, 0, 705],
//     [7, 4, 5, 7, 2930, 1, 6],
//     [7, 4, 5, 7, 2979, 0, 9],
//     [7, 4, 5, 7, 2985, 0, 58],
//     [7, 4, 5, 7, 2991, 0, 68],
//     [7, 4, 5, 29, 1527, 0, 67],
//     [7, 4, 5, 128, 1032, 0, 25],
//     [7, 4, 5, 128, 2401, 0, 6],
//     [7, 4, 5, 132, 1554, 0, 480],
//     [7, 4, 5, 134, 2283, 0, 82],
//     [7, 4, 5, 142, 1703, 0, 55],
//     [7, 4, 5, 145, 2182, 0, 94],
//     [7, 4, 5, 146, 2410, 0, 198],
//     [7, 4, 6, 0, 57, 0, 14],
//     [7, 4, 6, 31, 1799, 0, 5],
//     [7, 4, 6, 31, 2262, 0, 20],
//     [7, 4, 6, 32, 656, 0, 27],
//     [7, 4, 6, 32, 1079, 0, 32],
//     [7, 4, 6, 98, 1268, 0, 25],
//     [7, 4, 6, 98, 1471, 0, 9],
//     [7, 4, 6, 101, 22, 0, 17],
//     [7, 4, 6, 101, 62, 0, 6],
//     [7, 4, 6, 101, 652, 0, 6],
//     [7, 4, 6, 101, 1351, 0, 31],
//     [7, 4, 6, 101, 2365, 0, 9],
//     [7, 4, 6, 114, 1586, 0, 12],
//     [7, 4, 6, 114, 1591, 0, 5],
//     [7, 4, 6, 116, 267, 0, 9],
//     [7, 4, 6, 116, 1683, 0, 5],
//     [7, 4, 6, 135, 1791, 0, 12],
//     [7, 4, 6, 135, 2319, 0, 8],
//     [7, 4, 6, 135, 2322, 0, 9],
//     [7, 4, 6, 141, 267, 0, 7],
//     [7, 4, 6, 141, 2646, 0, 6],
//     [7, 4, 6, 155, 54, 0, 20],
//     [7, 4, 6, 155, 213, 0, 12],
//     [7, 4, 6, 155, 291, 0, 15],
//     [7, 4, 6, 155, 1410, 0, 36],
//     [7, 4, 6, 155, 1863, 0, 11],
//     [7, 4, 6, 167, 63, 0, 26],
//     [7, 4, 6, 167, 2356, 0, 20],
//     [7, 4, 6, 167, 2467, 0, 65],
//     [7, 4, 6, 167, 2469, 0, 32],
//     [7, 4, 6, 167, 2621, 0, 9],
//     [7, 4, 8, 26, 226, 1, 11],
//     [7, 4, 8, 28, 529, 0, 50],
//     [7, 4, 8, 44, 219, 1, 13],
//     [7, 4, 8, 44, 730, 1, 9],
//     [7, 4, 8, 50, 1044, 0, 5],
//     [7, 4, 8, 87, 203, 1, 8],
//     [7, 4, 8, 87, 217, 1, 11],
//     [7, 4, 8, 87, 236, 1, 5],
//     [7, 4, 8, 87, 2225, 1, 18],
//     [7, 4, 8, 93, 1273, 0, 8],
//     [7, 4, 8, 97, 1259, 0, 15],
//     [7, 4, 8, 100, 1076, 0, 6],
//     [7, 4, 8, 100, 1317, 0, 4],
//     [7, 4, 8, 100, 1338, 0, 298],
//     [7, 4, 8, 100, 1345, 0, 10],
//     [7, 4, 8, 100, 1375, 0, 42],
//     [7, 4, 8, 103, 1326, 0, 16],
//     [7, 4, 8, 103, 1327, 0, 32],
//     [7, 4, 8, 103, 1373, 0, 7],
//     [7, 4, 8, 110, 1535, 1, 17],
//     [7, 4, 8, 110, 2910, 1, 5],
//     [7, 4, 8, 111, 1557, 1, 9],
//     [7, 4, 8, 117, 424, 1, 25],
//     [7, 4, 8, 150, 2530, 0, 57],
//     [7, 4, 8, 164, 2031, 1, 5],
//     [7, 4, 8, 164, 2909, 1, 12],
//     [7, 4, 9, 49, 1007, 0, 79],
//     [7, 4, 9, 132, 2230, 0, 1047],
//     [7, 4, 9, 156, 629, 0, 15],
//     [7, 4, 9, 156, 2665, 0, 300],
//     [7, 4, 9, 156, 2669, 0, 320],
//     [7, 4, 9, 160, 2740, 0, 75],
//     [7, 4, 10, 77, 2650, 1, 8],
//     [7, 4, 11, 88, 1169, 0, 6],
//     [7, 4, 11, 88, 1176, 0, 6],
//     [7, 4, 11, 89, 1169, 0, 16],
//     [7, 4, 11, 89, 1175, 0, 9],
//     [7, 4, 11, 89, 1176, 0, 13],
//     [7, 4, 11, 96, 1235, 0, 100],
//     [7, 4, 11, 96, 1236, 0, 51],
//     [7, 4, 11, 96, 1240, 0, 34],
//     [7, 4, 11, 105, 1180, 0, 33],
//     [7, 4, 11, 105, 1452, 0, 52],
//     [7, 4, 11, 105, 1455, 0, 121],
//     [7, 4, 11, 109, 1508, 0, 182],
//     [7, 4, 11, 123, 2099, 0, 5],
//     [7, 4, 11, 123, 2909, 0, 26],
//     [7, 4, 11, 124, 2114, 0, 7],
//     [7, 4, 11, 149, 2418, 0, 130],
//     [7, 4, 11, 160, 2740, 0, 20],
//     [7, 4, 11, 162, 1916, 1, 40],
//     [7, 4, 11, 162, 1929, 1, 16],
//     [7, 4, 11, 162, 1935, 1, 25],
//     [7, 4, 11, 162, 1959, 1, 20],
//     [7, 4, 11, 162, 1960, 1, 25],
//     [7, 4, 11, 162, 1969, 1, 20],
//     [7, 4, 11, 162, 1981, 1, 33],
//     [7, 4, 11, 162, 1998, 1, 6],
//     [7, 4, 11, 162, 2027, 1, 10],
//     [7, 4, 11, 162, 2788, 1, 5],
//     [7, 4, 11, 162, 2798, 1, 35],
//     [7, 4, 11, 162, 2821, 1, 24],
//     [7, 4, 11, 162, 2828, 1, 25],
//     [7, 4, 11, 162, 2833, 1, 10],
//     [6, 1, 0, 133, 14, 0, 45],
//     [6, 1, 0, 133, 16, 0, 10],
//     [6, 1, 0, 133, 123, 0, 25],
//     [6, 1, 1, 14, 489, 0, 48],
//     [6, 1, 1, 19, 429, 0, 34],
//     [6, 1, 1, 19, 432, 0, 12],
//     [6, 1, 1, 19, 459, 0, 93],
//     [6, 1, 1, 19, 473, 0, 27],
//     [6, 1, 1, 19, 2952, 0, 25],
//     [6, 1, 1, 20, 440, 0, 319],
//     [6, 1, 2, 10, 195, 0, 55],
//     [6, 1, 2, 10, 553, 0, 175],
//     [6, 1, 3, 34, 1518, 0, 40],
//     [6, 1, 3, 35, 743, 0, 35],
//     [6, 1, 3, 36, 824, 0, 15],
//     [6, 1, 3, 36, 829, 0, 5],
//     [6, 1, 3, 36, 833, 0, 5],
//     [6, 1, 3, 37, 853, 0, 7],
//     [6, 1, 3, 37, 863, 0, 153],
//     [6, 1, 3, 37, 868, 0, 45],
//     [6, 1, 3, 37, 881, 0, 9],
//     [6, 1, 3, 37, 889, 0, 4],
//     [6, 1, 3, 38, 893, 0, 7],
//     [6, 1, 3, 42, 961, 0, 7],
//     [6, 1, 4, 57, 1443, 0, 5],
//     [6, 1, 4, 57, 2208, 0, 10],
//     [6, 1, 4, 66, 1100, 0, 33],
//     [6, 1, 4, 66, 1895, 0, 15],
//     [6, 1, 4, 66, 1904, 0, 13],
//     [6, 1, 4, 67, 44, 0, 48],
//     [6, 1, 4, 67, 508, 0, 14],
//     [6, 1, 4, 67, 513, 0, 5],
//     [6, 1, 4, 67, 516, 0, 10],
//     [6, 1, 4, 67, 520, 0, 6],
//     [6, 1, 4, 72, 981, 0, 45],
//     [6, 1, 4, 78, 2357, 0, 130],
//     [6, 1, 4, 81, 257, 0, 6],
//     [6, 1, 4, 135, 2265, 0, 9],
//     [6, 1, 5, 2, 1523, 0, 14],
//     [6, 1, 5, 2, 2303, 0, 21],
//     [6, 1, 5, 4, 160, 0, 13],
//     [6, 1, 5, 5, 1560, 0, 186],
//     [6, 1, 5, 5, 2211, 0, 359],
//     [6, 1, 5, 5, 2933, 0, 77],
//     [6, 1, 5, 5, 2937, 0, 270],
//     [6, 1, 5, 7, 2930, 1, 14],
//     [6, 1, 5, 7, 2985, 0, 311],
//     [6, 1, 5, 7, 2991, 0, 63],
//     [6, 1, 5, 126, 537, 0, 22],
//     [6, 1, 5, 126, 1441, 0, 10],
//     [6, 1, 5, 126, 1638, 0, 60],
//     [6, 1, 5, 126, 1647, 0, 16],
//     [6, 1, 5, 128, 1032, 0, 7],
//     [6, 1, 5, 128, 1034, 0, 11],
//     [6, 1, 5, 128, 2395, 0, 243],
//     [6, 1, 5, 128, 2401, 0, 146],
//     [6, 1, 5, 131, 576, 0, 12],
//     [6, 1, 5, 131, 1824, 0, 6],
//     [6, 1, 5, 134, 2283, 0, 147],
//     [6, 1, 5, 142, 1703, 0, 29],
//     [6, 1, 5, 144, 2411, 0, 26],
//     [6, 1, 5, 146, 2410, 0, 312],
//     [6, 1, 6, 30, 105, 0, 20],
//     [6, 1, 6, 30, 566, 0, 6],
//     [6, 1, 6, 30, 575, 0, 5],
//     [6, 1, 6, 31, 21, 0, 15],
//     [6, 1, 6, 31, 1728, 0, 14],
//     [6, 1, 6, 31, 1805, 0, 6],
//     [6, 1, 6, 51, 1505, 0, 14],
//     [6, 1, 6, 98, 2068, 0, 10],
//     [6, 1, 6, 101, 347, 0, 152],
//     [6, 1, 6, 101, 1363, 0, 3],
//     [6, 1, 6, 101, 2354, 0, 11],
//     [6, 1, 6, 101, 2358, 0, 4],
//     [6, 1, 6, 101, 2596, 0, 55],
//     [6, 1, 6, 116, 1614, 0, 7],
//     [6, 1, 6, 116, 2377, 0, 6],
//     [6, 1, 6, 116, 2518, 0, 9],
//     [6, 1, 6, 116, 2554, 0, 4],
//     [6, 1, 6, 116, 2560, 0, 44],
//     [6, 1, 6, 116, 2562, 0, 16],
//     [6, 1, 6, 120, 943, 0, 50],
//     [6, 1, 6, 120, 1895, 0, 12],
//     [6, 1, 6, 129, 565, 0, 63],
//     [6, 1, 6, 135, 45, 0, 26],
//     [6, 1, 6, 135, 562, 0, 17],
//     [6, 1, 6, 135, 581, 0, 18],
//     [6, 1, 6, 135, 2265, 0, 9],
//     [6, 1, 6, 141, 2560, 0, 15],
//     [6, 1, 6, 141, 2647, 0, 10],
//     [6, 1, 6, 155, 2516, 0, 5],
//     [6, 1, 6, 155, 2554, 0, 14],
//     [6, 1, 6, 167, 278, 0, 28],
//     [6, 1, 6, 167, 1295, 0, 8],
//     [6, 1, 6, 167, 2516, 0, 8],
//     [6, 1, 6, 167, 2518, 0, 10],
//     [6, 1, 6, 167, 2519, 0, 106],
//     [6, 1, 6, 167, 2540, 0, 72],
//     [6, 1, 6, 167, 2553, 0, 4],
//     [6, 1, 6, 167, 2560, 0, 17],
//     [6, 1, 6, 167, 2585, 0, 9],
//     [6, 1, 6, 167, 2627, 0, 24],
//     [6, 1, 8, 48, 999, 0, 15],
//     [6, 1, 8, 48, 1002, 0, 5],
//     [6, 1, 8, 50, 1033, 0, 7],
//     [6, 1, 8, 87, 230, 1, 11],
//     [6, 1, 8, 87, 236, 1, 41],
//     [6, 1, 8, 87, 707, 1, 4],
//     [6, 1, 8, 87, 723, 1, 5],
//     [6, 1, 8, 92, 1167, 0, 4],
//     [6, 1, 8, 93, 1201, 0, 18],
//     [6, 1, 8, 93, 1281, 0, 5],
//     [6, 1, 8, 94, 1151, 0, 5],
//     [6, 1, 8, 94, 1161, 0, 2],
//     [6, 1, 8, 94, 1228, 0, 2],
//     [6, 1, 8, 94, 1234, 0, 28],
//     [6, 1, 8, 94, 1282, 0, 4],
//     [6, 1, 8, 94, 2067, 0, 4],
//     [6, 1, 8, 97, 1162, 0, 10],
//     [6, 1, 8, 100, 1338, 0, 541],
//     [6, 1, 8, 100, 1345, 0, 53],
//     [6, 1, 8, 103, 1326, 0, 31],
//     [6, 1, 8, 103, 1327, 0, 74],
//     [6, 1, 8, 103, 1338, 0, 21],
//     [6, 1, 8, 110, 1530, 1, 10],
//     [6, 1, 8, 110, 1996, 1, 8],
//     [6, 1, 8, 110, 2910, 1, 4],
//     [6, 1, 8, 117, 714, 1, 2],
//     [6, 1, 8, 117, 1874, 1, 18],
//     [6, 1, 8, 150, 108, 0, 9],
//     [6, 1, 8, 150, 2525, 0, 30],
//     [6, 1, 8, 150, 2526, 0, 9],
//     [6, 1, 8, 150, 2534, 0, 5],
//     [6, 1, 8, 154, 2328, 0, 25],
//     [6, 1, 8, 154, 2688, 0, 17],
//     [6, 1, 8, 164, 2910, 1, 14],
//     [6, 1, 9, 156, 630, 0, 29],
//     [6, 1, 9, 156, 859, 0, 15],
//     [6, 1, 9, 156, 2665, 0, 667],
//     [6, 1, 9, 160, 2740, 0, 64],
//     [6, 1, 10, 161, 2746, 0, 4],
//     [6, 1, 10, 161, 2748, 0, 5],
//     [6, 1, 11, 88, 1169, 0, 23],
//     [6, 1, 11, 88, 1176, 0, 13],
//     [6, 1, 11, 88, 1179, 0, 20],
//     [6, 1, 11, 89, 1145, 0, 10],
//     [6, 1, 11, 89, 1190, 0, 11],
//     [6, 1, 11, 96, 1169, 0, 50],
//     [6, 1, 11, 96, 1235, 0, 104],
//     [6, 1, 11, 96, 1236, 0, 20],
//     [6, 1, 11, 96, 1240, 0, 99],
//     [6, 1, 11, 105, 1450, 0, 23],
//     [6, 1, 11, 105, 1455, 0, 59],
//     [6, 1, 11, 105, 1508, 0, 14],
//     [6, 1, 11, 109, 1136, 0, 6],
//     [6, 1, 11, 109, 1508, 0, 821],
//     [6, 1, 11, 124, 2118, 0, 20],
//     [6, 1, 11, 162, 1921, 1, 11],
//     [6, 1, 11, 162, 1935, 1, 10],
//     [6, 1, 11, 162, 1958, 1, 31],
//     [6, 1, 11, 162, 1960, 1, 6],
//     [6, 1, 11, 162, 1965, 1, 10],
//     [6, 1, 11, 162, 1969, 1, 10],
//     [6, 1, 11, 162, 2038, 1, 13],
//     [6, 1, 11, 162, 2044, 1, 10],
//     [6, 1, 11, 162, 2250, 1, 6],
//     [6, 1, 11, 162, 2428, 1, 16],
//     [6, 1, 11, 162, 2798, 1, 13],
//     [6, 1, 11, 162, 2818, 1, 5],
//     [6, 1, 11, 162, 2825, 1, 8],
//     [6, 1, 11, 162, 2833, 1, 7],
//     [6, 2, 0, 133, 123, 0, 22],
//     [6, 2, 1, 13, 366, 0, 12],
//     [6, 2, 1, 14, 489, 0, 46],
//     [6, 2, 1, 16, 396, 1, 11],
//     [6, 2, 1, 19, 297, 0, 20],
//     [6, 2, 1, 19, 425, 0, 14],
//     [6, 2, 1, 19, 429, 0, 66],
//     [6, 2, 1, 19, 459, 0, 66],
//     [6, 2, 1, 19, 473, 0, 30],
//     [6, 2, 1, 19, 2952, 0, 18],
//     [6, 2, 1, 20, 440, 0, 259],
//     [6, 2, 1, 21, 2798, 0, 19],
//     [6, 2, 2, 10, 195, 0, 15],
//     [6, 2, 2, 10, 553, 0, 165],
//     [6, 2, 3, 34, 669, 0, 4],
//     [6, 2, 3, 34, 803, 0, 11],
//     [6, 2, 3, 34, 1518, 0, 31],
//     [6, 2, 3, 35, 743, 0, 59],
//     [6, 2, 3, 36, 668, 0, 2],
//     [6, 2, 3, 36, 823, 0, 7],
//     [6, 2, 3, 36, 828, 0, 6],
//     [6, 2, 3, 37, 669, 0, 19],
//     [6, 2, 3, 37, 863, 0, 319],
//     [6, 2, 3, 37, 865, 0, 5],
//     [6, 2, 3, 37, 867, 0, 15],
//     [6, 2, 3, 37, 868, 0, 33],
//     [6, 2, 3, 37, 874, 0, 17],
//     [6, 2, 3, 37, 877, 0, 15],
//     [6, 2, 3, 38, 863, 0, 5],
//     [6, 2, 3, 38, 868, 0, 3],
//     [6, 2, 3, 41, 767, 0, 25],
//     [6, 2, 4, 54, 283, 0, 5],
//     [6, 2, 4, 56, 635, 0, 10],
//     [6, 2, 4, 57, 649, 0, 14],
//     [6, 2, 4, 57, 1108, 0, 11],
//     [6, 2, 4, 61, 257, 0, 2],
//     [6, 2, 4, 66, 1903, 0, 8],
//     [6, 2, 4, 67, 516, 0, 10],
//     [6, 2, 4, 67, 2064, 0, 24],
//     [6, 2, 4, 72, 981, 0, 49],
//     [6, 2, 4, 72, 1385, 0, 8],
//     [6, 2, 4, 78, 1406, 0, 12],
//     [6, 2, 4, 84, 2967, 0, 5],
//     [6, 2, 4, 118, 1864, 0, 13],
//     [6, 2, 5, 2, 2303, 0, 26],
//     [6, 2, 5, 5, 1560, 0, 268],
//     [6, 2, 5, 5, 2211, 0, 365],
//     [6, 2, 5, 5, 2933, 0, 119],
//     [6, 2, 5, 5, 2937, 0, 259],
//     [6, 2, 5, 7, 2303, 1, 19],
//     [6, 2, 5, 7, 2930, 1, 40],
//     [6, 2, 5, 7, 2985, 0, 351],
//     [6, 2, 5, 7, 2991, 0, 216],
//     [6, 2, 5, 128, 2154, 0, 14],
//     [6, 2, 5, 128, 2395, 0, 65],
//     [6, 2, 5, 128, 2401, 0, 45],
//     [6, 2, 5, 134, 2283, 0, 36],
//     [6, 2, 5, 142, 1703, 0, 6],
//     [6, 2, 5, 144, 2411, 0, 42],
//     [6, 2, 5, 146, 2410, 0, 412],
//     [6, 2, 6, 30, 585, 0, 88],
//     [6, 2, 6, 31, 618, 0, 5],
//     [6, 2, 6, 31, 626, 0, 8],
//     [6, 2, 6, 31, 1721, 0, 9],
//     [6, 2, 6, 98, 1137, 0, 140],
//     [6, 2, 6, 101, 658, 0, 60],
//     [6, 2, 6, 101, 2508, 0, 13],
//     [6, 2, 6, 101, 2572, 0, 5],
//     [6, 2, 6, 116, 2503, 0, 7],
//     [6, 2, 6, 116, 2508, 0, 73],
//     [6, 2, 6, 116, 2572, 0, 48],
//     [6, 2, 6, 116, 2579, 0, 27],
//     [6, 2, 6, 116, 2580, 0, 15],
//     [6, 2, 6, 120, 943, 0, 6],
//     [6, 2, 6, 135, 601, 0, 8],
//     [6, 2, 6, 135, 607, 0, 18],
//     [6, 2, 6, 135, 1753, 0, 9],
//     [6, 2, 6, 135, 1754, 0, 9],
//     [6, 2, 6, 141, 2781, 0, 8],
//     [6, 2, 6, 155, 1358, 0, 26],
//     [6, 2, 6, 155, 2504, 0, 42],
//     [6, 2, 6, 155, 2508, 0, 39],
//     [6, 2, 6, 155, 2572, 0, 3],
//     [6, 2, 6, 167, 657, 0, 23],
//     [6, 2, 6, 167, 2500, 0, 204],
//     [6, 2, 6, 167, 2508, 0, 9],
//     [6, 2, 6, 167, 2521, 0, 214],
//     [6, 2, 6, 167, 2566, 0, 17],
//     [6, 2, 6, 167, 2572, 0, 10],
//     [6, 2, 6, 167, 2579, 0, 4],
//     [6, 2, 6, 167, 2611, 0, 40],
//     [6, 2, 6, 167, 2975, 0, 64],
//     [6, 2, 8, 44, 1874, 1, 11],
//     [6, 2, 8, 87, 215, 1, 8],
//     [6, 2, 8, 87, 216, 1, 7],
//     [6, 2, 8, 87, 227, 1, 7],
//     [6, 2, 8, 87, 234, 1, 15],
//     [6, 2, 8, 87, 236, 1, 28],
//     [6, 2, 8, 87, 879, 1, 16],
//     [6, 2, 8, 90, 1133, 0, 11],
//     [6, 2, 8, 92, 1280, 0, 2],
//     [6, 2, 8, 93, 1134, 0, 11],
//     [6, 2, 8, 93, 1176, 0, 7],
//     [6, 2, 8, 93, 1201, 0, 7],
//     [6, 2, 8, 97, 1123, 0, 3],
//     [6, 2, 8, 97, 1259, 0, 18],
//     [6, 2, 8, 100, 1338, 0, 427],
//     [6, 2, 8, 100, 1339, 0, 16],
//     [6, 2, 8, 100, 1345, 0, 39],
//     [6, 2, 8, 103, 1326, 0, 58],
//     [6, 2, 8, 103, 1327, 0, 67],
//     [6, 2, 8, 103, 1338, 0, 5],
//     [6, 2, 8, 103, 1363, 0, 3],
//     [6, 2, 8, 110, 1536, 1, 7],
//     [6, 2, 8, 110, 2910, 1, 5],
//     [6, 2, 8, 117, 1884, 1, 4],
//     [6, 2, 8, 117, 1898, 1, 8],
//     [6, 2, 8, 150, 2605, 0, 13],
//     [6, 2, 8, 151, 2605, 0, 10],
//     [6, 2, 8, 158, 2720, 1, 112],
//     [6, 2, 8, 163, 166, 0, 18],
//     [6, 2, 8, 164, 1530, 1, 14],
//     [6, 2, 8, 164, 1977, 1, 2],
//     [6, 2, 8, 164, 2910, 1, 6],
//     [6, 2, 8, 164, 2923, 1, 5],
//     [6, 2, 9, 49, 1007, 0, 90],
//     [6, 2, 9, 156, 2665, 0, 640],
//     [6, 2, 9, 160, 2740, 0, 30],
//     [6, 2, 9, 160, 2741, 0, 40],
//     [6, 2, 10, 77, 2650, 1, 28],
//     [6, 2, 11, 88, 1123, 0, 10],
//     [6, 2, 11, 89, 1165, 0, 27],
//     [6, 2, 11, 89, 1208, 0, 18],
//     [6, 2, 11, 89, 1257, 0, 7],
//     [6, 2, 11, 96, 1129, 0, 8],
//     [6, 2, 11, 96, 1162, 0, 10],
//     [6, 2, 11, 96, 1176, 0, 7],
//     [6, 2, 11, 96, 1235, 0, 54],
//     [6, 2, 11, 96, 1236, 0, 60],
//     [6, 2, 11, 96, 1240, 0, 87],
//     [6, 2, 11, 96, 1250, 0, 6],
//     [6, 2, 11, 96, 1258, 0, 6],
//     [6, 2, 11, 105, 1418, 0, 21],
//     [6, 2, 11, 105, 1455, 0, 154],
//     [6, 2, 11, 105, 2268, 0, 40],
//     [6, 2, 11, 105, 2740, 0, 14],
//     [6, 2, 11, 109, 1508, 0, 570],
//     [6, 2, 11, 109, 2342, 0, 16],
//     [6, 2, 11, 124, 2122, 0, 5],
//     [6, 2, 11, 160, 2740, 0, 42],
//     [6, 2, 11, 162, 1934, 1, 10],
//     [6, 2, 11, 162, 1935, 1, 24],
//     [6, 2, 11, 162, 1960, 1, 26],
//     [6, 2, 11, 162, 2013, 1, 4],
//     [6, 2, 11, 162, 2425, 1, 29],
//     [6, 2, 11, 162, 2798, 1, 72],
//     [6, 2, 11, 162, 2818, 1, 10],
//     [6, 2, 11, 162, 2961, 1, 7],
//     [6, 3, 1, 14, 316, 0, 61],
//     [6, 3, 1, 19, 425, 0, 49],
//     [6, 3, 1, 19, 429, 0, 41],
//     [6, 3, 1, 19, 432, 0, 36],
//     [6, 3, 1, 19, 459, 0, 221],
//     [6, 3, 1, 19, 473, 0, 23],
//     [6, 3, 1, 20, 440, 0, 196],
//     [6, 3, 1, 22, 451, 1, 18],
//     [6, 3, 2, 10, 195, 0, 20],
//     [6, 3, 2, 10, 553, 0, 212],
//     [6, 3, 3, 35, 743, 0, 37],
//     [6, 3, 3, 35, 812, 0, 18],
//     [6, 3, 3, 37, 863, 0, 5],
//     [6, 3, 3, 38, 892, 0, 3],
//     [6, 3, 3, 38, 893, 0, 42],
//     [6, 3, 3, 38, 905, 0, 22],
//     [6, 3, 3, 38, 911, 0, 98],
//     [6, 3, 3, 39, 916, 0, 8],
//     [6, 3, 3, 39, 926, 0, 7],
//     [6, 3, 3, 39, 927, 0, 4],
//     [6, 3, 3, 39, 928, 0, 3],
//     [6, 3, 3, 39, 935, 0, 13],
//     [6, 3, 3, 39, 937, 0, 3],
//     [6, 3, 3, 41, 957, 0, 4],
//     [6, 3, 4, 57, 252, 0, 6],
//     [6, 3, 4, 57, 255, 0, 5],
//     [6, 3, 4, 72, 0, 0, 8],
//     [6, 3, 4, 72, 981, 0, 66],
//     [6, 3, 4, 72, 1438, 0, 7],
//     [6, 3, 4, 74, 2469, 0, 15],
//     [6, 3, 4, 79, 290, 0, 8],
//     [6, 3, 4, 83, 2941, 0, 5],
//     [6, 3, 4, 84, 2210, 0, 6],
//     [6, 3, 4, 84, 2635, 0, 10],
//     [6, 3, 5, 1, 1566, 0, 8],
//     [6, 3, 5, 2, 2303, 0, 8],
//     [6, 3, 5, 4, 160, 0, 20],
//     [6, 3, 5, 5, 1560, 0, 100],
//     [6, 3, 5, 5, 2211, 0, 372],
//     [6, 3, 5, 5, 2932, 0, 96],
//     [6, 3, 5, 5, 2933, 0, 37],
//     [6, 3, 5, 5, 2937, 0, 201],
//     [6, 3, 5, 7, 2303, 1, 9],
//     [6, 3, 5, 7, 2704, 0, 62],
//     [6, 3, 5, 7, 2981, 0, 44],
//     [6, 3, 5, 7, 2985, 0, 163],
//     [6, 3, 5, 7, 2991, 0, 136],
//     [6, 3, 5, 128, 1032, 0, 10],
//     [6, 3, 5, 128, 1039, 0, 9],
//     [6, 3, 5, 128, 2395, 0, 158],
//     [6, 3, 5, 128, 2398, 0, 10],
//     [6, 3, 5, 128, 2401, 0, 24],
//     [6, 3, 5, 134, 2283, 0, 30],
//     [6, 3, 5, 142, 1703, 0, 11],
//     [6, 3, 5, 144, 2411, 0, 45],
//     [6, 3, 5, 146, 2410, 0, 276],
//     [6, 3, 6, 30, 2345, 0, 49],
//     [6, 3, 6, 30, 2724, 0, 50],
//     [6, 3, 6, 31, 617, 0, 10],
//     [6, 3, 6, 31, 2259, 0, 11],
//     [6, 3, 6, 31, 2260, 0, 8],
//     [6, 3, 6, 98, 1213, 0, 7],
//     [6, 3, 6, 98, 1480, 0, 46],
//     [6, 3, 6, 101, 2609, 0, 10],
//     [6, 3, 6, 113, 1541, 0, 4],
//     [6, 3, 6, 113, 1543, 0, 11],
//     [6, 3, 6, 113, 1577, 0, 5],
//     [6, 3, 6, 113, 1663, 0, 10],
//     [6, 3, 6, 113, 2883, 0, 14],
//     [6, 3, 6, 113, 2888, 0, 4],
//     [6, 3, 6, 116, 31, 0, 9],
//     [6, 3, 6, 116, 274, 0, 19],
//     [6, 3, 6, 116, 283, 0, 5],
//     [6, 3, 6, 116, 1089, 0, 27],
//     [6, 3, 6, 116, 1429, 0, 13],
//     [6, 3, 6, 116, 1577, 0, 5],
//     [6, 3, 6, 116, 1612, 0, 6],
//     [6, 3, 6, 116, 1661, 0, 5],
//     [6, 3, 6, 116, 1662, 0, 52],
//     [6, 3, 6, 116, 1683, 0, 15],
//     [6, 3, 6, 116, 2261, 0, 13],
//     [6, 3, 6, 116, 2878, 0, 22],
//     [6, 3, 6, 116, 2880, 0, 3],
//     [6, 3, 6, 116, 2883, 0, 4],
//     [6, 3, 6, 120, 791, 0, 12],
//     [6, 3, 6, 125, 2910, 0, 15],
//     [6, 3, 6, 125, 2916, 0, 17],
//     [6, 3, 6, 135, 603, 0, 31],
//     [6, 3, 6, 135, 1782, 0, 17],
//     [6, 3, 6, 135, 2177, 0, 10],
//     [6, 3, 6, 141, 270, 0, 7],
//     [6, 3, 6, 141, 274, 0, 59],
//     [6, 3, 6, 141, 1350, 0, 16],
//     [6, 3, 6, 155, 90, 0, 7],
//     [6, 3, 6, 155, 283, 0, 4],
//     [6, 3, 6, 155, 2344, 0, 13],
//     [6, 3, 6, 155, 2345, 0, 20],
//     [6, 3, 6, 155, 2779, 0, 94],
//     [6, 3, 6, 158, 2731, 1, 148],
//     [6, 3, 8, 26, 527, 1, 8],
//     [6, 3, 8, 90, 1422, 0, 5],
//     [6, 3, 8, 93, 1129, 0, 8],
//     [6, 3, 8, 93, 1201, 0, 9],
//     [6, 3, 8, 97, 1133, 0, 5],
//     [6, 3, 8, 97, 1259, 0, 6],
//     [6, 3, 8, 97, 1261, 0, 15],
//     [6, 3, 8, 97, 1264, 0, 13],
//     [6, 3, 8, 97, 1278, 0, 14],
//     [6, 3, 8, 99, 1333, 0, 15],
//     [6, 3, 8, 100, 1163, 0, 15],
//     [6, 3, 8, 100, 1318, 0, 13],
//     [6, 3, 8, 100, 1338, 0, 433],
//     [6, 3, 8, 100, 1345, 0, 41],
//     [6, 3, 8, 103, 1286, 0, 5],
//     [6, 3, 8, 103, 1326, 0, 44],
//     [6, 3, 8, 103, 1327, 0, 68],
//     [6, 3, 8, 110, 1532, 1, 5],
//     [6, 3, 8, 110, 1534, 1, 10],
//     [6, 3, 8, 110, 1535, 1, 3],
//     [6, 3, 8, 110, 1536, 1, 7],
//     [6, 3, 8, 111, 1557, 1, 10],
//     [6, 3, 8, 111, 1561, 1, 9],
//     [6, 3, 8, 164, 1531, 1, 5],
//     [6, 3, 8, 164, 1535, 1, 14],
//     [6, 3, 8, 164, 1977, 1, 6],
//     [6, 3, 9, 156, 2665, 0, 790],
//     [6, 3, 9, 156, 2740, 0, 30],
//     [6, 3, 9, 160, 2740, 0, 70],
//     [6, 3, 10, 76, 2650, 0, 7],
//     [6, 3, 11, 88, 1169, 0, 8],
//     [6, 3, 11, 89, 1169, 0, 54],
//     [6, 3, 11, 89, 1204, 0, 50],
//     [6, 3, 11, 96, 1187, 0, 12],
//     [6, 3, 11, 96, 1235, 0, 119],
//     [6, 3, 11, 96, 1240, 0, 99],
//     [6, 3, 11, 96, 1277, 0, 19],
//     [6, 3, 11, 105, 1289, 0, 10],
//     [6, 3, 11, 105, 1451, 0, 69],
//     [6, 3, 11, 105, 1455, 0, 108],
//     [6, 3, 11, 105, 2740, 0, 10],
//     [6, 3, 11, 109, 1508, 0, 349],
//     [6, 3, 11, 124, 2120, 0, 4],
//     [6, 3, 11, 160, 2740, 0, 6],
//     [6, 3, 11, 162, 1958, 1, 45],
//     [6, 3, 11, 162, 2798, 1, 49],
//     [6, 3, 11, 162, 2818, 1, 17],
//     [6, 4, 0, 133, 123, 0, 10],
//     [6, 4, 1, 13, 366, 0, 98],
//     [6, 4, 1, 14, 385, 0, 24],
//     [6, 4, 1, 19, 459, 0, 47],
//     [6, 4, 1, 20, 440, 0, 231],
//     [6, 4, 1, 21, 455, 0, 17],
//     [6, 4, 1, 22, 451, 1, 12],
//     [6, 4, 2, 10, 195, 0, 40],
//     [6, 4, 2, 10, 553, 0, 59],
//     [6, 4, 3, 35, 812, 0, 8],
//     [6, 4, 3, 38, 911, 0, 7],
//     [6, 4, 3, 39, 762, 0, 7],
//     [6, 4, 3, 39, 922, 0, 11],
//     [6, 4, 3, 39, 926, 0, 5],
//     [6, 4, 3, 41, 949, 0, 20],
//     [6, 4, 3, 43, 965, 0, 14],
//     [6, 4, 4, 57, 91, 0, 11],
//     [6, 4, 4, 67, 508, 0, 5],
//     [6, 4, 4, 69, 2201, 0, 5],
//     [6, 4, 5, 1, 1566, 0, 24],
//     [6, 4, 5, 4, 80, 0, 653],
//     [6, 4, 5, 5, 1560, 0, 138],
//     [6, 4, 5, 5, 2211, 0, 285],
//     [6, 4, 5, 5, 2706, 0, 87],
//     [6, 4, 5, 5, 2933, 0, 95],
//     [6, 4, 5, 5, 2937, 0, 11],
//     [6, 4, 5, 7, 2704, 0, 70],
//     [6, 4, 5, 7, 2981, 0, 7],
//     [6, 4, 5, 7, 2985, 0, 259],
//     [6, 4, 5, 7, 2991, 0, 147],
//     [6, 4, 5, 126, 1647, 0, 71],
//     [6, 4, 5, 128, 2395, 0, 178],
//     [6, 4, 5, 128, 2401, 0, 4],
//     [6, 4, 5, 134, 2283, 0, 29],
//     [6, 4, 5, 146, 2410, 0, 214],
//     [6, 4, 6, 30, 1801, 0, 8],
//     [6, 4, 6, 98, 1221, 0, 10],
//     [6, 4, 6, 116, 696, 0, 5],
//     [6, 4, 6, 116, 1660, 0, 4],
//     [6, 4, 6, 116, 1676, 0, 14],
//     [6, 4, 6, 116, 1683, 0, 3],
//     [6, 4, 6, 120, 319, 0, 40],
//     [6, 4, 6, 125, 1677, 0, 3],
//     [6, 4, 6, 125, 1783, 0, 60],
//     [6, 4, 6, 125, 2091, 0, 5],
//     [6, 4, 6, 135, 1786, 0, 8],
//     [6, 4, 6, 141, 2689, 0, 25],
//     [6, 4, 6, 167, 1425, 0, 3678],
//     [6, 4, 6, 167, 2478, 0, 147],
//     [6, 4, 6, 167, 2479, 0, 65],
//     [6, 4, 6, 167, 2528, 0, 12],
//     [6, 4, 6, 167, 2530, 0, 5],
//     [6, 4, 6, 167, 2577, 0, 49],
//     [6, 4, 6, 167, 2610, 0, 14],
//     [6, 4, 8, 26, 100, 1, 5],
//     [6, 4, 8, 28, 545, 0, 69],
//     [6, 4, 8, 28, 1646, 0, 120],
//     [6, 4, 8, 87, 231, 1, 7],
//     [6, 4, 8, 87, 236, 1, 26],
//     [6, 4, 8, 87, 711, 1, 8],
//     [6, 4, 8, 93, 1169, 0, 15],
//     [6, 4, 8, 93, 1201, 0, 10],
//     [6, 4, 8, 97, 1128, 0, 25],
//     [6, 4, 8, 97, 1129, 0, 5],
//     [6, 4, 8, 100, 1338, 0, 177],
//     [6, 4, 8, 100, 1342, 0, 8],
//     [6, 4, 8, 100, 1345, 0, 21],
//     [6, 4, 8, 103, 1326, 0, 35],
//     [6, 4, 8, 103, 1327, 0, 8],
//     [6, 4, 8, 110, 1531, 1, 16],
//     [6, 4, 8, 110, 2910, 1, 15],
//     [6, 4, 8, 150, 2525, 0, 8],
//     [6, 4, 8, 150, 2530, 0, 28],
//     [6, 4, 8, 150, 2576, 0, 13],
//     [6, 4, 8, 154, 2685, 0, 331],
//     [6, 4, 8, 164, 1976, 1, 7],
//     [6, 4, 8, 164, 1977, 1, 15],
//     [6, 4, 8, 164, 2017, 1, 7],
//     [6, 4, 8, 164, 2292, 1, 20],
//     [6, 4, 8, 164, 2910, 1, 14],
//     [6, 4, 9, 156, 1103, 0, 17],
//     [6, 4, 9, 156, 2665, 0, 611],
//     [6, 4, 9, 160, 2740, 0, 40],
//     [6, 4, 9, 166, 2943, 0, 393],
//     [6, 4, 10, 12, 354, 1, 10],
//     [6, 4, 10, 76, 2649, 0, 5],
//     [6, 4, 10, 77, 2651, 1, 6],
//     [6, 4, 11, 88, 1169, 0, 42],
//     [6, 4, 11, 89, 1141, 0, 5],
//     [6, 4, 11, 89, 1169, 0, 15],
//     [6, 4, 11, 89, 1199, 0, 8],
//     [6, 4, 11, 89, 1208, 0, 60],
//     [6, 4, 11, 96, 1210, 0, 123],
//     [6, 4, 11, 96, 1236, 0, 57],
//     [6, 4, 11, 96, 1240, 0, 39],
//     [6, 4, 11, 96, 2527, 0, 24],
//     [6, 4, 11, 105, 1455, 0, 136],
//     [6, 4, 11, 105, 2740, 0, 10],
//     [6, 4, 11, 109, 1508, 0, 113],
//     [6, 4, 11, 162, 1932, 1, 40],
//     [6, 4, 11, 162, 1935, 1, 15],
//     [6, 4, 11, 162, 1958, 1, 39],
//     [6, 4, 11, 162, 1969, 1, 4],
//     [6, 4, 11, 162, 2046, 1, 19],
//     [6, 4, 11, 162, 2798, 1, 34],
//     [6, 4, 11, 162, 2816, 1, 10],
//     [5, 0, 5, 128, 2395, 0, 8],
//     [5, 0, 5, 128, 2401, 0, 9],
//     [5, 1, 0, 9, 121, 0, 80],
//     [5, 1, 0, 9, 1670, 0, 56],
//     [5, 1, 0, 133, 123, 0, 32],
//     [5, 1, 0, 133, 132, 0, 7],
//     [5, 1, 0, 133, 133, 0, 17],
//     [5, 1, 0, 133, 139, 0, 90],
//     [5, 1, 0, 133, 144, 0, 135],
//     [5, 1, 0, 133, 2782, 0, 23],
//     [5, 1, 1, 11, 187, 0, 31],
//     [5, 1, 1, 13, 298, 0, 14],
//     [5, 1, 1, 13, 358, 0, 37],
//     [5, 1, 1, 13, 421, 0, 63],
//     [5, 1, 1, 14, 181, 0, 83],
//     [5, 1, 1, 14, 386, 0, 361],
//     [5, 1, 1, 14, 411, 0, 48],
//     [5, 1, 1, 14, 490, 0, 53],
//     [5, 1, 1, 17, 407, 0, 15],
//     [5, 1, 1, 18, 188, 0, 57],
//     [5, 1, 1, 19, 461, 0, 3],
//     [5, 1, 1, 20, 434, 0, 42],
//     [5, 1, 1, 20, 440, 0, 37],
//     [5, 1, 1, 20, 448, 0, 58],
//     [5, 1, 1, 20, 498, 0, 102],
//     [5, 1, 1, 22, 451, 1, 16],
//     [5, 1, 1, 24, 188, 0, 12],
//     [5, 1, 2, 10, 175, 0, 106],
//     [5, 1, 2, 140, 177, 0, 238],
//     [5, 1, 2, 140, 178, 0, 82],
//     [5, 1, 2, 140, 301, 0, 5],
//     [5, 1, 2, 140, 2143, 0, 69],
//     [5, 1, 3, 33, 795, 0, 7],
//     [5, 1, 3, 34, 800, 0, 10],
//     [5, 1, 3, 36, 823, 0, 4],
//     [5, 1, 3, 36, 828, 0, 8],
//     [5, 1, 3, 36, 833, 0, 5],
//     [5, 1, 3, 36, 843, 0, 10],
//     [5, 1, 3, 37, 853, 0, 16],
//     [5, 1, 3, 40, 944, 0, 11],
//     [5, 1, 3, 41, 949, 0, 3],
//     [5, 1, 3, 41, 950, 0, 55],
//     [5, 1, 4, 54, 274, 0, 5],
//     [5, 1, 4, 58, 1485, 0, 3],
//     [5, 1, 4, 59, 20, 0, 4],
//     [5, 1, 4, 66, 2792, 0, 9],
//     [5, 1, 4, 67, 516, 0, 4],
//     [5, 1, 4, 67, 520, 0, 8],
//     [5, 1, 4, 72, 1387, 0, 8],
//     [5, 1, 4, 82, 49, 0, 4],
//     [5, 1, 4, 83, 257, 0, 2],
//     [5, 1, 4, 84, 257, 0, 8],
//     [5, 1, 4, 106, 2772, 0, 31],
//     [5, 1, 4, 135, 35, 0, 14],
//     [5, 1, 4, 135, 558, 0, 21],
//     [5, 1, 5, 1, 1564, 0, 3],
//     [5, 1, 5, 2, 1524, 0, 18],
//     [5, 1, 5, 3, 1045, 0, 5],
//     [5, 1, 5, 3, 1525, 0, 8],
//     [5, 1, 5, 3, 1636, 0, 23],
//     [5, 1, 5, 3, 2985, 0, 3],
//     [5, 1, 5, 7, 1523, 0, 5],
//     [5, 1, 5, 7, 2981, 0, 15],
//     [5, 1, 5, 7, 2985, 0, 13],
//     [5, 1, 5, 7, 2986, 1, 9],
//     [5, 1, 5, 7, 2991, 0, 6],
//     [5, 1, 5, 7, 2998, 0, 6],
//     [5, 1, 5, 126, 1642, 0, 24],
//     [5, 1, 5, 128, 533, 0, 9],
//     [5, 1, 5, 128, 992, 0, 11],
//     [5, 1, 5, 128, 1029, 0, 13],
//     [5, 1, 5, 128, 1032, 0, 67],
//     [5, 1, 5, 128, 2390, 0, 12],
//     [5, 1, 5, 128, 2395, 0, 125],
//     [5, 1, 5, 128, 2401, 0, 240],
//     [5, 1, 5, 131, 1495, 0, 28],
//     [5, 1, 5, 131, 1824, 0, 21],
//     [5, 1, 5, 131, 1826, 0, 15],
//     [5, 1, 5, 134, 2283, 0, 28],
//     [5, 1, 5, 134, 2285, 0, 17],
//     [5, 1, 5, 139, 152, 1, 20],
//     [5, 1, 5, 142, 1699, 0, 41],
//     [5, 1, 5, 142, 1703, 0, 13],
//     [5, 1, 5, 144, 2411, 0, 25],
//     [5, 1, 6, 30, 34, 0, 12],
//     [5, 1, 6, 31, 243, 0, 46],
//     [5, 1, 6, 31, 588, 0, 17],
//     [5, 1, 6, 32, 24, 0, 55],
//     [5, 1, 6, 32, 650, 0, 12],
//     [5, 1, 6, 32, 2744, 0, 13],
//     [5, 1, 6, 101, 20, 0, 5],
//     [5, 1, 6, 101, 274, 0, 5],
//     [5, 1, 6, 101, 1370, 0, 6],
//     [5, 1, 6, 106, 2518, 0, 18],
//     [5, 1, 6, 106, 2768, 0, 45],
//     [5, 1, 6, 106, 2969, 0, 43],
//     [5, 1, 6, 106, 3016, 0, 11],
//     [5, 1, 6, 116, 1434, 0, 4],
//     [5, 1, 6, 116, 1681, 0, 6],
//     [5, 1, 6, 116, 1683, 0, 24],
//     [5, 1, 6, 116, 2214, 0, 6],
//     [5, 1, 6, 116, 2288, 0, 3],
//     [5, 1, 6, 116, 2518, 0, 8],
//     [5, 1, 6, 116, 2522, 0, 15],
//     [5, 1, 6, 120, 1857, 0, 90],
//     [5, 1, 6, 120, 1858, 0, 12],
//     [5, 1, 6, 129, 2434, 0, 7],
//     [5, 1, 6, 135, 35, 0, 14],
//     [5, 1, 6, 135, 558, 0, 21],
//     [5, 1, 6, 135, 579, 0, 21],
//     [5, 1, 6, 135, 580, 0, 7],
//     [5, 1, 6, 135, 1001, 0, 12],
//     [5, 1, 6, 135, 1739, 0, 19],
//     [5, 1, 6, 135, 2279, 0, 5],
//     [5, 1, 6, 141, 2969, 0, 105],
//     [5, 1, 6, 167, 651, 0, 22],
//     [5, 1, 6, 167, 2105, 0, 328],
//     [5, 1, 6, 167, 2532, 0, 6],
//     [5, 1, 8, 26, 2433, 1, 9],
//     [5, 1, 8, 48, 1002, 0, 13],
//     [5, 1, 8, 50, 1043, 0, 17],
//     [5, 1, 8, 87, 236, 1, 32],
//     [5, 1, 8, 87, 237, 1, 5],
//     [5, 1, 8, 87, 238, 1, 7],
//     [5, 1, 8, 87, 727, 1, 5],
//     [5, 1, 8, 87, 728, 1, 5],
//     [5, 1, 8, 87, 733, 1, 7],
//     [5, 1, 8, 93, 1132, 0, 8],
//     [5, 1, 8, 93, 2067, 0, 5],
//     [5, 1, 8, 94, 1225, 0, 28],
//     [5, 1, 8, 94, 1226, 0, 6],
//     [5, 1, 8, 94, 2067, 0, 2],
//     [5, 1, 8, 97, 1259, 0, 3],
//     [5, 1, 8, 99, 1378, 0, 14],
//     [5, 1, 8, 100, 1338, 0, 519],
//     [5, 1, 8, 100, 1345, 0, 27],
//     [5, 1, 8, 103, 1326, 0, 45],
//     [5, 1, 8, 103, 1327, 0, 88],
//     [5, 1, 8, 110, 1530, 1, 3],
//     [5, 1, 8, 110, 1531, 1, 8],
//     [5, 1, 8, 110, 1535, 1, 5],
//     [5, 1, 8, 110, 2910, 1, 9],
//     [5, 1, 8, 111, 1557, 1, 10],
//     [5, 1, 8, 117, 2221, 1, 20],
//     [5, 1, 8, 117, 2229, 1, 9],
//     [5, 1, 8, 151, 1061, 0, 6],
//     [5, 1, 8, 164, 1530, 1, 4],
//     [5, 1, 8, 164, 2909, 1, 6],
//     [5, 1, 8, 164, 2910, 1, 13],
//     [5, 1, 8, 164, 2923, 1, 3],
//     [5, 1, 9, 49, 189, 0, 90],
//     [5, 1, 9, 49, 1007, 0, 83],
//     [5, 1, 9, 132, 458, 0, 13],
//     [5, 1, 9, 132, 2230, 0, 967],
//     [5, 1, 9, 156, 631, 0, 23],
//     [5, 1, 9, 156, 2665, 0, 587],
//     [5, 1, 9, 160, 2740, 0, 103],
//     [5, 1, 10, 12, 352, 1, 6],
//     [5, 1, 10, 76, 1910, 0, 5],
//     [5, 1, 10, 76, 2650, 0, 5],
//     [5, 1, 10, 77, 2650, 1, 20],
//     [5, 1, 10, 161, 1489, 0, 10],
//     [5, 1, 10, 161, 2749, 0, 7],
//     [5, 1, 11, 89, 1184, 0, 10],
//     [5, 1, 11, 89, 1200, 0, 11],
//     [5, 1, 11, 89, 1208, 0, 13],
//     [5, 1, 11, 96, 1184, 0, 5],
//     [5, 1, 11, 96, 1235, 0, 22],
//     [5, 1, 11, 96, 1236, 0, 32],
//     [5, 1, 11, 96, 1240, 0, 37],
//     [5, 1, 11, 105, 1455, 0, 132],
//     [5, 1, 11, 105, 2740, 0, 10],
//     [5, 1, 11, 109, 1508, 0, 606],
//     [5, 1, 11, 109, 1510, 0, 4],
//     [5, 1, 11, 162, 187, 1, 7],
//     [5, 1, 11, 162, 1935, 1, 28],
//     [5, 1, 11, 162, 1940, 1, 34],
//     [5, 1, 11, 162, 1958, 1, 53],
//     [5, 1, 11, 162, 1960, 1, 10],
//     [5, 1, 11, 162, 1969, 1, 15],
//     [5, 1, 11, 162, 2022, 1, 9],
//     [5, 1, 11, 162, 2725, 1, 28],
//     [5, 1, 11, 162, 2798, 1, 37],
//     [5, 1, 11, 162, 2827, 1, 28],
//     [5, 1, 11, 162, 2828, 1, 8],
//     [5, 1, 11, 162, 2831, 1, 40],
//     [5, 1, 11, 162, 2851, 1, 35],
//     [5, 1, 11, 162, 2963, 1, 25],
//     [5, 2, 0, 9, 1670, 0, 169],
//     [5, 2, 0, 9, 2299, 0, 11],
//     [5, 2, 0, 133, 132, 0, 38],
//     [5, 2, 0, 133, 139, 0, 42],
//     [5, 2, 0, 133, 144, 0, 42],
//     [5, 2, 0, 133, 2782, 0, 85],
//     [5, 2, 0, 133, 2783, 0, 52],
//     [5, 2, 1, 13, 172, 0, 15],
//     [5, 2, 1, 13, 362, 0, 47],
//     [5, 2, 1, 13, 421, 0, 48],
//     [5, 2, 1, 14, 181, 0, 146],
//     [5, 2, 1, 14, 386, 0, 356],
//     [5, 2, 1, 14, 387, 0, 31],
//     [5, 2, 1, 14, 389, 0, 87],
//     [5, 2, 1, 14, 411, 0, 20],
//     [5, 2, 1, 14, 489, 0, 40],
//     [5, 2, 1, 16, 396, 1, 100],
//     [5, 2, 1, 16, 2247, 1, 147],
//     [5, 2, 1, 18, 188, 0, 47],
//     [5, 2, 1, 19, 461, 0, 38],
//     [5, 2, 1, 20, 434, 0, 53],
//     [5, 2, 1, 20, 440, 0, 196],
//     [5, 2, 1, 20, 448, 0, 149],
//     [5, 2, 1, 20, 463, 0, 41],
//     [5, 2, 1, 20, 498, 0, 43],
//     [5, 2, 1, 21, 455, 0, 16],
//     [5, 2, 1, 22, 451, 1, 146],
//     [5, 2, 1, 22, 454, 1, 77],
//     [5, 2, 2, 10, 172, 0, 17],
//     [5, 2, 2, 10, 175, 0, 60],
//     [5, 2, 2, 140, 177, 0, 280],
//     [5, 2, 2, 140, 178, 0, 102],
//     [5, 2, 2, 140, 2143, 0, 50],
//     [5, 2, 3, 34, 773, 0, 4],
//     [5, 2, 3, 34, 800, 0, 45],
//     [5, 2, 3, 35, 812, 0, 66],
//     [5, 2, 3, 35, 906, 0, 5],
//     [5, 2, 3, 36, 747, 0, 5],
//     [5, 2, 3, 36, 823, 0, 4],
//     [5, 2, 3, 36, 828, 0, 10],
//     [5, 2, 3, 37, 739, 0, 5],
//     [5, 2, 3, 37, 851, 0, 2],
//     [5, 2, 3, 37, 853, 0, 5],
//     [5, 2, 3, 37, 863, 0, 21],
//     [5, 2, 3, 37, 865, 0, 17],
//     [5, 2, 3, 37, 887, 0, 33],
//     [5, 2, 3, 37, 1616, 0, 14],
//     [5, 2, 3, 37, 1893, 0, 9],
//     [5, 2, 3, 41, 950, 0, 67],
//     [5, 2, 3, 41, 954, 0, 11],
//     [5, 2, 3, 86, 2355, 0, 23],
//     [5, 2, 4, 56, 633, 0, 37],
//     [5, 2, 4, 58, 1270, 0, 5],
//     [5, 2, 4, 65, 47, 0, 13],
//     [5, 2, 4, 67, 509, 0, 10],
//     [5, 2, 4, 67, 516, 0, 6],
//     [5, 2, 4, 72, 644, 0, 11],
//     [5, 2, 4, 72, 1384, 0, 4],
//     [5, 2, 4, 72, 1386, 0, 3],
//     [5, 2, 4, 72, 1713, 0, 12],
//     [5, 2, 5, 1, 1570, 0, 13],
//     [5, 2, 5, 1, 2163, 0, 23],
//     [5, 2, 5, 1, 2910, 0, 12],
//     [5, 2, 5, 2, 2151, 0, 15],
//     [5, 2, 5, 3, 1636, 0, 29],
//     [5, 2, 5, 7, 1032, 0, 12],
//     [5, 2, 5, 7, 1523, 0, 11],
//     [5, 2, 5, 7, 1556, 0, 8],
//     [5, 2, 5, 7, 2985, 0, 76],
//     [5, 2, 5, 7, 2986, 1, 41],
//     [5, 2, 5, 7, 2991, 0, 32],
//     [5, 2, 5, 128, 1032, 0, 5],
//     [5, 2, 5, 128, 2395, 0, 7],
//     [5, 2, 5, 128, 2401, 0, 53],
//     [5, 2, 5, 131, 1824, 0, 30],
//     [5, 2, 5, 134, 2283, 0, 43],
//     [5, 2, 5, 134, 2285, 0, 5],
//     [5, 2, 5, 138, 309, 1, 13],
//     [5, 2, 5, 138, 311, 1, 22],
//     [5, 2, 5, 139, 152, 1, 30],
//     [5, 2, 5, 142, 1699, 0, 48],
//     [5, 2, 5, 144, 2411, 0, 53],
//     [5, 2, 5, 145, 2183, 0, 10],
//     [5, 2, 6, 30, 274, 0, 3],
//     [5, 2, 6, 30, 1858, 0, 7],
//     [5, 2, 6, 31, 616, 0, 34],
//     [5, 2, 6, 31, 1088, 0, 7],
//     [5, 2, 6, 31, 1764, 0, 7],
//     [5, 2, 6, 32, 1063, 0, 3],
//     [5, 2, 6, 32, 1088, 0, 13],
//     [5, 2, 6, 101, 2470, 0, 6],
//     [5, 2, 6, 101, 2516, 0, 46],
//     [5, 2, 6, 101, 2555, 0, 14],
//     [5, 2, 6, 106, 2404, 0, 10],
//     [5, 2, 6, 106, 2773, 0, 7],
//     [5, 2, 6, 116, 274, 0, 3],
//     [5, 2, 6, 116, 283, 0, 4],
//     [5, 2, 6, 116, 1611, 0, 5],
//     [5, 2, 6, 116, 1612, 0, 5],
//     [5, 2, 6, 116, 1683, 0, 75],
//     [5, 2, 6, 116, 2149, 0, 10],
//     [5, 2, 6, 116, 2469, 0, 12],
//     [5, 2, 6, 116, 2508, 0, 31],
//     [5, 2, 6, 116, 2510, 0, 8],
//     [5, 2, 6, 116, 2784, 0, 10],
//     [5, 2, 6, 116, 2901, 0, 25],
//     [5, 2, 6, 120, 690, 0, 15],
//     [5, 2, 6, 135, 589, 0, 13],
//     [5, 2, 6, 135, 590, 0, 11],
//     [5, 2, 6, 135, 1731, 0, 16],
//     [5, 2, 6, 135, 1792, 0, 13],
//     [5, 2, 6, 141, 274, 0, 5],
//     [5, 2, 6, 141, 2637, 0, 5],
//     [5, 2, 6, 141, 2969, 0, 94],
//     [5, 2, 6, 155, 274, 0, 10],
//     [5, 2, 6, 155, 1430, 0, 9],
//     [5, 2, 6, 155, 1503, 0, 7],
//     [5, 2, 6, 155, 2511, 0, 4],
//     [5, 2, 6, 155, 2542, 0, 4],
//     [5, 2, 6, 167, 704, 0, 9],
//     [5, 2, 6, 167, 1296, 0, 7],
//     [5, 2, 6, 167, 2459, 0, 5],
//     [5, 2, 6, 167, 2477, 0, 4],
//     [5, 2, 6, 167, 2583, 0, 3],
//     [5, 2, 6, 167, 2868, 0, 284],
//     [5, 2, 6, 167, 2997, 0, 15],
//     [5, 2, 8, 26, 98, 1, 10],
//     [5, 2, 8, 87, 207, 1, 4],
//     [5, 2, 8, 87, 220, 1, 8],
//     [5, 2, 8, 87, 221, 1, 7],
//     [5, 2, 8, 87, 235, 1, 15],
//     [5, 2, 8, 87, 236, 1, 21],
//     [5, 2, 8, 87, 248, 1, 10],
//     [5, 2, 8, 87, 684, 1, 3],
//     [5, 2, 8, 87, 686, 1, 4],
//     [5, 2, 8, 93, 1169, 0, 5],
//     [5, 2, 8, 97, 1263, 0, 4],
//     [5, 2, 8, 100, 1326, 0, 6],
//     [5, 2, 8, 100, 1338, 0, 363],
//     [5, 2, 8, 100, 1345, 0, 28],
//     [5, 2, 8, 103, 1326, 0, 14],
//     [5, 2, 8, 103, 1327, 0, 102],
//     [5, 2, 8, 103, 1382, 0, 2],
//     [5, 2, 8, 107, 167, 0, 104],
//     [5, 2, 8, 110, 1531, 1, 6],
//     [5, 2, 8, 110, 1535, 1, 22],
//     [5, 2, 8, 110, 1584, 1, 8],
//     [5, 2, 8, 110, 2028, 1, 4],
//     [5, 2, 8, 110, 2910, 1, 7],
//     [5, 2, 8, 111, 1584, 1, 5],
//     [5, 2, 8, 111, 2216, 1, 14],
//     [5, 2, 8, 117, 2218, 1, 15],
//     [5, 2, 8, 117, 2246, 1, 13],
//     [5, 2, 8, 157, 1468, 1, 10],
//     [5, 2, 8, 164, 1584, 1, 3],
//     [5, 2, 8, 164, 1976, 1, 18],
//     [5, 2, 8, 164, 2908, 1, 13],
//     [5, 2, 8, 164, 2910, 1, 13],
//     [5, 2, 9, 49, 1007, 0, 123],
//     [5, 2, 9, 132, 458, 0, 57],
//     [5, 2, 9, 132, 2230, 0, 844],
//     [5, 2, 9, 156, 2665, 0, 538],
//     [5, 2, 9, 160, 2740, 0, 64],
//     [5, 2, 10, 12, 352, 1, 10],
//     [5, 2, 10, 12, 356, 1, 15],
//     [5, 2, 10, 76, 2449, 0, 15],
//     [5, 2, 10, 76, 2650, 0, 7],
//     [5, 2, 10, 77, 2650, 1, 35],
//     [5, 2, 10, 161, 2747, 0, 10],
//     [5, 2, 10, 161, 2750, 0, 6],
//     [5, 2, 11, 89, 1173, 0, 5],
//     [5, 2, 11, 89, 1176, 0, 6],
//     [5, 2, 11, 96, 1123, 0, 13],
//     [5, 2, 11, 96, 1235, 0, 17],
//     [5, 2, 11, 96, 1240, 0, 142],
//     [5, 2, 11, 96, 1393, 0, 23],
//     [5, 2, 11, 96, 2447, 0, 22],
//     [5, 2, 11, 105, 1455, 0, 99],
//     [5, 2, 11, 105, 2653, 0, 11],
//     [5, 2, 11, 105, 2740, 0, 16],
//     [5, 2, 11, 109, 1508, 0, 409],
//     [5, 2, 11, 109, 1510, 0, 22],
//     [5, 2, 11, 149, 333, 0, 77],
//     [5, 2, 11, 162, 1931, 1, 38],
//     [5, 2, 11, 162, 1935, 1, 86],
//     [5, 2, 11, 162, 2051, 1, 15],
//     [5, 2, 11, 162, 2426, 1, 33],
//     [5, 2, 11, 162, 2727, 1, 13],
//     [5, 2, 11, 162, 2788, 1, 3],
//     [5, 2, 11, 162, 2798, 1, 10],
//     [5, 2, 11, 162, 2818, 1, 20],
//     [5, 2, 11, 162, 2826, 1, 5],
//     [5, 2, 11, 162, 2828, 1, 21],
//     [5, 2, 11, 162, 2830, 1, 10],
//     [5, 2, 11, 162, 2850, 1, 5],
//     [5, 3, 0, 9, 115, 0, 7],
//     [5, 3, 0, 9, 121, 0, 25],
//     [5, 3, 0, 9, 1670, 0, 42],
//     [5, 3, 0, 9, 2783, 0, 5],
//     [5, 3, 0, 133, 123, 0, 38],
//     [5, 3, 0, 133, 132, 0, 4],
//     [5, 3, 0, 133, 139, 0, 45],
//     [5, 3, 0, 133, 2782, 0, 30],
//     [5, 3, 1, 13, 183, 0, 30],
//     [5, 3, 1, 13, 360, 0, 22],
//     [5, 3, 1, 13, 386, 0, 10],
//     [5, 3, 1, 13, 397, 0, 11],
//     [5, 3, 1, 13, 2244, 0, 20],
//     [5, 3, 1, 14, 181, 0, 112],
//     [5, 3, 1, 14, 386, 0, 251],
//     [5, 3, 1, 14, 401, 0, 19],
//     [5, 3, 1, 14, 411, 0, 20],
//     [5, 3, 1, 14, 498, 0, 12],
//     [5, 3, 1, 15, 421, 0, 87],
//     [5, 3, 1, 16, 396, 1, 65],
//     [5, 3, 1, 16, 397, 1, 8],
//     [5, 3, 1, 18, 188, 0, 22],
//     [5, 3, 1, 19, 438, 0, 24],
//     [5, 3, 1, 20, 434, 0, 31],
//     [5, 3, 1, 20, 440, 0, 151],
//     [5, 3, 1, 20, 448, 0, 263],
//     [5, 3, 1, 20, 498, 0, 55],
//     [5, 3, 1, 22, 453, 1, 15],
//     [5, 3, 1, 22, 454, 1, 82],
//     [5, 3, 2, 140, 177, 0, 250],
//     [5, 3, 2, 140, 178, 0, 54],
//     [5, 3, 2, 140, 2143, 0, 59],
//     [5, 3, 3, 34, 740, 0, 9],
//     [5, 3, 3, 34, 800, 0, 9],
//     [5, 3, 3, 35, 812, 0, 54],
//     [5, 3, 3, 36, 800, 0, 28],
//     [5, 3, 3, 37, 885, 0, 4],
//     [5, 3, 3, 38, 752, 0, 13],
//     [5, 3, 3, 38, 756, 0, 5],
//     [5, 3, 3, 38, 893, 0, 15],
//     [5, 3, 3, 38, 905, 0, 7],
//     [5, 3, 3, 38, 907, 0, 4],
//     [5, 3, 3, 38, 908, 0, 10],
//     [5, 3, 3, 38, 911, 0, 17],
//     [5, 3, 3, 38, 975, 0, 5],
//     [5, 3, 3, 38, 2700, 0, 2],
//     [5, 3, 3, 39, 761, 0, 5],
//     [5, 3, 3, 39, 763, 0, 8],
//     [5, 3, 3, 39, 934, 0, 16],
//     [5, 3, 3, 39, 935, 0, 11],
//     [5, 3, 3, 41, 673, 0, 26],
//     [5, 3, 3, 41, 950, 0, 176],
//     [5, 3, 4, 0, 25, 0, 6],
//     [5, 3, 4, 67, 507, 0, 9],
//     [5, 3, 4, 67, 516, 0, 17],
//     [5, 3, 4, 72, 2203, 0, 10],
//     [5, 3, 5, 1, 1564, 0, 6],
//     [5, 3, 5, 1, 2860, 0, 5],
//     [5, 3, 5, 2, 1521, 0, 44],
//     [5, 3, 5, 2, 1524, 0, 7],
//     [5, 3, 5, 2, 2295, 0, 4],
//     [5, 3, 5, 5, 2927, 0, 17],
//     [5, 3, 5, 6, 1390, 0, 6],
//     [5, 3, 5, 7, 2930, 1, 11],
//     [5, 3, 5, 7, 2985, 0, 19],
//     [5, 3, 5, 7, 2986, 1, 16],
//     [5, 3, 5, 7, 2991, 0, 12],
//     [5, 3, 5, 45, 1029, 0, 10],
//     [5, 3, 5, 126, 1645, 0, 59],
//     [5, 3, 5, 126, 1648, 0, 30],
//     [5, 3, 5, 128, 2395, 0, 32],
//     [5, 3, 5, 128, 2401, 0, 26],
//     [5, 3, 5, 134, 2283, 0, 138],
//     [5, 3, 5, 134, 2285, 0, 8],
//     [5, 3, 5, 138, 311, 1, 55],
//     [5, 3, 5, 142, 1699, 0, 67],
//     [5, 3, 5, 144, 2411, 0, 37],
//     [5, 3, 5, 144, 2414, 0, 3],
//     [5, 3, 5, 159, 2304, 1, 336],
//     [5, 3, 6, 31, 1719, 0, 7],
//     [5, 3, 6, 31, 1770, 0, 4],
//     [5, 3, 6, 31, 1804, 0, 10],
//     [5, 3, 6, 32, 26, 0, 43],
//     [5, 3, 6, 32, 1810, 0, 37],
//     [5, 3, 6, 98, 1131, 0, 10],
//     [5, 3, 6, 98, 1216, 0, 7],
//     [5, 3, 6, 101, 1362, 0, 7],
//     [5, 3, 6, 101, 1368, 0, 8],
//     [5, 3, 6, 108, 1501, 0, 5],
//     [5, 3, 6, 113, 1545, 0, 13],
//     [5, 3, 6, 113, 1579, 0, 5],
//     [5, 3, 6, 113, 1580, 0, 6],
//     [5, 3, 6, 113, 1582, 0, 4],
//     [5, 3, 6, 113, 2882, 0, 9],
//     [5, 3, 6, 113, 2884, 0, 11],
//     [5, 3, 6, 113, 2886, 0, 6],
//     [5, 3, 6, 113, 2890, 0, 10],
//     [5, 3, 6, 113, 2895, 0, 4],
//     [5, 3, 6, 113, 2897, 0, 6],
//     [5, 3, 6, 114, 1892, 0, 5],
//     [5, 3, 6, 120, 1858, 0, 15],
//     [5, 3, 6, 129, 1808, 0, 5],
//     [5, 3, 6, 135, 997, 0, 7],
//     [5, 3, 6, 135, 1747, 0, 26],
//     [5, 3, 6, 135, 1756, 0, 25],
//     [5, 3, 6, 135, 2422, 0, 10],
//     [5, 3, 6, 141, 270, 0, 3],
//     [5, 3, 6, 141, 274, 0, 8],
//     [5, 3, 6, 141, 284, 0, 6],
//     [5, 3, 6, 141, 287, 0, 3],
//     [5, 3, 6, 141, 641, 0, 19],
//     [5, 3, 6, 155, 2070, 0, 5],
//     [5, 3, 6, 167, 3010, 0, 11],
//     [5, 3, 8, 26, 525, 1, 5],
//     [5, 3, 8, 87, 236, 1, 32],
//     [5, 3, 8, 87, 734, 1, 5],
//     [5, 3, 8, 93, 1129, 0, 3],
//     [5, 3, 8, 93, 1133, 0, 6],
//     [5, 3, 8, 93, 1169, 0, 5],
//     [5, 3, 8, 94, 1227, 0, 5],
//     [5, 3, 8, 97, 1129, 0, 5],
//     [5, 3, 8, 97, 1132, 0, 12],
//     [5, 3, 8, 97, 1133, 0, 5],
//     [5, 3, 8, 97, 1255, 0, 4],
//     [5, 3, 8, 97, 1259, 0, 9],
//     [5, 3, 8, 100, 1338, 0, 439],
//     [5, 3, 8, 100, 1345, 0, 39],
//     [5, 3, 8, 103, 1326, 0, 17],
//     [5, 3, 8, 103, 1327, 0, 66],
//     [5, 3, 8, 110, 7, 1, 5],
//     [5, 3, 8, 110, 1531, 1, 4],
//     [5, 3, 8, 110, 1535, 1, 15],
//     [5, 3, 8, 110, 1557, 1, 4],
//     [5, 3, 8, 110, 2032, 1, 4],
//     [5, 3, 8, 110, 2909, 1, 6],
//     [5, 3, 8, 110, 2910, 1, 10],
//     [5, 3, 8, 111, 2083, 1, 13],
//     [5, 3, 8, 111, 2909, 1, 5],
//     [5, 3, 8, 111, 2914, 1, 4],
//     [5, 3, 8, 151, 2606, 0, 8],
//     [5, 3, 8, 164, 1976, 1, 4],
//     [5, 3, 8, 164, 2910, 1, 3],
//     [5, 3, 9, 49, 1007, 0, 90],
//     [5, 3, 9, 132, 458, 0, 28],
//     [5, 3, 9, 132, 2230, 0, 1268],
//     [5, 3, 9, 156, 2665, 0, 615],
//     [5, 3, 9, 160, 2740, 0, 60],
//     [5, 3, 10, 12, 353, 1, 6],
//     [5, 3, 10, 77, 2650, 1, 16],
//     [5, 3, 11, 88, 1169, 0, 6],
//     [5, 3, 11, 88, 1178, 0, 11],
//     [5, 3, 11, 88, 1196, 0, 8],
//     [5, 3, 11, 96, 1135, 0, 20],
//     [5, 3, 11, 96, 1184, 0, 69],
//     [5, 3, 11, 96, 1224, 0, 39],
//     [5, 3, 11, 96, 1235, 0, 37],
//     [5, 3, 11, 96, 1236, 0, 36],
//     [5, 3, 11, 96, 1239, 0, 20],
//     [5, 3, 11, 96, 1240, 0, 32],
//     [5, 3, 11, 105, 1455, 0, 184],
//     [5, 3, 11, 105, 1459, 0, 31],
//     [5, 3, 11, 105, 2740, 0, 25],
//     [5, 3, 11, 107, 2676, 0, 4],
//     [5, 3, 11, 109, 1508, 0, 269],
//     [5, 3, 11, 109, 1510, 0, 6],
//     [5, 3, 11, 109, 2090, 0, 3],
//     [5, 3, 11, 123, 2078, 0, 7],
//     [5, 3, 11, 162, 1931, 1, 15],
//     [5, 3, 11, 162, 1935, 1, 73],
//     [5, 3, 11, 162, 1969, 1, 38],
//     [5, 3, 11, 162, 1981, 1, 26],
//     [5, 3, 11, 162, 2049, 1, 28],
//     [5, 3, 11, 162, 2053, 1, 19],
//     [5, 3, 11, 162, 2251, 1, 36],
//     [5, 3, 11, 162, 2387, 1, 20],
//     [5, 3, 11, 162, 2431, 1, 40],
//     [5, 3, 11, 162, 2828, 1, 12],
//     [5, 3, 11, 162, 2836, 1, 7],
//     [5, 4, 0, 9, 121, 0, 155],
//     [5, 4, 0, 9, 132, 0, 9],
//     [5, 4, 0, 9, 140, 0, 3],
//     [5, 4, 0, 9, 1670, 0, 49],
//     [5, 4, 0, 133, 123, 0, 19],
//     [5, 4, 0, 133, 132, 0, 21],
//     [5, 4, 0, 133, 139, 0, 17],
//     [5, 4, 0, 133, 2782, 0, 31],
//     [5, 4, 0, 133, 2798, 0, 4],
//     [5, 4, 1, 11, 171, 0, 115],
//     [5, 4, 1, 13, 178, 0, 116],
//     [5, 4, 1, 13, 476, 0, 10],
//     [5, 4, 1, 14, 181, 0, 160],
//     [5, 4, 1, 14, 386, 0, 263],
//     [5, 4, 1, 14, 411, 0, 24],
//     [5, 4, 1, 14, 489, 0, 8],
//     [5, 4, 1, 15, 421, 0, 46],
//     [5, 4, 1, 16, 396, 1, 86],
//     [5, 4, 1, 16, 397, 1, 13],
//     [5, 4, 1, 18, 188, 0, 23],
//     [5, 4, 1, 19, 438, 0, 28],
//     [5, 4, 1, 19, 461, 0, 10],
//     [5, 4, 1, 20, 434, 0, 65],
//     [5, 4, 1, 20, 440, 0, 106],
//     [5, 4, 1, 20, 448, 0, 58],
//     [5, 4, 1, 20, 498, 0, 67],
//     [5, 4, 1, 21, 455, 0, 23],
//     [5, 4, 1, 22, 451, 1, 49],
//     [5, 4, 1, 22, 453, 1, 10],
//     [5, 4, 1, 22, 454, 1, 79],
//     [5, 4, 1, 23, 456, 0, 14],
//     [5, 4, 2, 10, 175, 0, 113],
//     [5, 4, 2, 140, 177, 0, 232],
//     [5, 4, 2, 140, 2143, 0, 87],
//     [5, 4, 3, 35, 812, 0, 12],
//     [5, 4, 3, 38, 752, 0, 21],
//     [5, 4, 3, 38, 754, 0, 14],
//     [5, 4, 3, 38, 893, 0, 27],
//     [5, 4, 3, 38, 898, 0, 2],
//     [5, 4, 3, 38, 905, 0, 18],
//     [5, 4, 3, 38, 906, 0, 11],
//     [5, 4, 3, 38, 911, 0, 11],
//     [5, 4, 3, 38, 912, 0, 16],
//     [5, 4, 3, 39, 916, 0, 8],
//     [5, 4, 3, 39, 921, 0, 6],
//     [5, 4, 3, 39, 928, 0, 6],
//     [5, 4, 3, 39, 930, 0, 4],
//     [5, 4, 3, 39, 931, 0, 8],
//     [5, 4, 3, 39, 934, 0, 10],
//     [5, 4, 3, 39, 935, 0, 14],
//     [5, 4, 3, 41, 950, 0, 157],
//     [5, 4, 4, 63, 1416, 0, 40],
//     [5, 4, 4, 67, 516, 0, 5],
//     [5, 4, 4, 68, 2074, 0, 4],
//     [5, 4, 4, 72, 1815, 0, 5],
//     [5, 4, 4, 72, 1816, 0, 10],
//     [5, 4, 4, 74, 2467, 0, 4],
//     [5, 4, 4, 74, 2584, 0, 10],
//     [5, 4, 4, 81, 2413, 0, 8],
//     [5, 4, 4, 84, 2966, 0, 5],
//     [5, 4, 4, 85, 2373, 0, 57],
//     [5, 4, 5, 1, 2163, 0, 17],
//     [5, 4, 5, 2, 1524, 0, 24],
//     [5, 4, 5, 2, 2295, 0, 21],
//     [5, 4, 5, 3, 1636, 0, 22],
//     [5, 4, 5, 5, 2927, 0, 21],
//     [5, 4, 5, 6, 2926, 0, 19],
//     [5, 4, 5, 6, 2930, 0, 8],
//     [5, 4, 5, 7, 1032, 0, 12],
//     [5, 4, 5, 7, 2408, 0, 13],
//     [5, 4, 5, 7, 2985, 0, 47],
//     [5, 4, 5, 7, 2986, 1, 11],
//     [5, 4, 5, 7, 2991, 0, 22],
//     [5, 4, 5, 128, 1031, 0, 20],
//     [5, 4, 5, 128, 1032, 0, 10],
//     [5, 4, 5, 128, 2395, 0, 59],
//     [5, 4, 5, 128, 2401, 0, 27],
//     [5, 4, 5, 131, 1824, 0, 18],
//     [5, 4, 5, 134, 2283, 0, 88],
//     [5, 4, 5, 138, 131, 1, 20],
//     [5, 4, 5, 138, 311, 1, 7],
//     [5, 4, 5, 138, 2762, 1, 20],
//     [5, 4, 5, 142, 1699, 0, 19],
//     [5, 4, 5, 144, 2411, 0, 53],
//     [5, 4, 5, 159, 1715, 1, 15],
//     [5, 4, 5, 159, 1716, 1, 8],
//     [5, 4, 6, 30, 2179, 0, 10],
//     [5, 4, 6, 31, 1720, 0, 27],
//     [5, 4, 6, 31, 2260, 0, 4],
//     [5, 4, 6, 31, 2264, 0, 8],
//     [5, 4, 6, 32, 1062, 0, 6],
//     [5, 4, 6, 98, 1149, 0, 23],
//     [5, 4, 6, 98, 1218, 0, 14],
//     [5, 4, 6, 98, 1479, 0, 28],
//     [5, 4, 6, 101, 23, 0, 14],
//     [5, 4, 6, 101, 65, 0, 91],
//     [5, 4, 6, 101, 66, 0, 35],
//     [5, 4, 6, 101, 1868, 0, 14],
//     [5, 4, 6, 108, 1421, 0, 61],
//     [5, 4, 6, 108, 1429, 0, 9],
//     [5, 4, 6, 108, 1499, 0, 37],
//     [5, 4, 6, 108, 1501, 0, 23],
//     [5, 4, 6, 113, 1576, 0, 58],
//     [5, 4, 6, 113, 2896, 0, 4],
//     [5, 4, 6, 116, 94, 0, 53],
//     [5, 4, 6, 116, 1404, 0, 9],
//     [5, 4, 6, 116, 1405, 0, 3],
//     [5, 4, 6, 116, 1417, 0, 12],
//     [5, 4, 6, 116, 1683, 0, 3],
//     [5, 4, 6, 116, 2595, 0, 102],
//     [5, 4, 6, 120, 2968, 0, 29],
//     [5, 4, 6, 125, 1705, 0, 11],
//     [5, 4, 6, 125, 2891, 0, 31],
//     [5, 4, 6, 135, 1784, 0, 20],
//     [5, 4, 6, 135, 2333, 0, 12],
//     [5, 4, 6, 141, 270, 0, 29],
//     [5, 4, 6, 155, 1367, 0, 3],
//     [5, 4, 8, 48, 1000, 0, 10],
//     [5, 4, 8, 87, 236, 1, 9],
//     [5, 4, 8, 87, 682, 1, 6],
//     [5, 4, 8, 87, 699, 1, 3],
//     [5, 4, 8, 87, 708, 1, 5],
//     [5, 4, 8, 93, 1214, 0, 4],
//     [5, 4, 8, 97, 2907, 0, 4],
//     [5, 4, 8, 100, 1320, 0, 4],
//     [5, 4, 8, 100, 1338, 0, 279],
//     [5, 4, 8, 100, 1345, 0, 25],
//     [5, 4, 8, 100, 1348, 0, 6],
//     [5, 4, 8, 103, 1326, 0, 14],
//     [5, 4, 8, 103, 1327, 0, 72],
//     [5, 4, 8, 110, 1531, 1, 9],
//     [5, 4, 8, 110, 1535, 1, 28],
//     [5, 4, 8, 110, 1585, 1, 5],
//     [5, 4, 8, 110, 1986, 1, 7],
//     [5, 4, 8, 110, 1990, 1, 6],
//     [5, 4, 8, 110, 2029, 1, 9],
//     [5, 4, 8, 150, 2530, 0, 15],
//     [5, 4, 8, 151, 265, 0, 14],
//     [5, 4, 8, 164, 1104, 1, 10],
//     [5, 4, 8, 164, 1530, 1, 14],
//     [5, 4, 8, 164, 2909, 1, 15],
//     [5, 4, 9, 49, 1010, 0, 124],
//     [5, 4, 9, 49, 1013, 0, 88],
//     [5, 4, 9, 132, 458, 0, 44],
//     [5, 4, 9, 132, 2230, 0, 1077],
//     [5, 4, 9, 156, 2257, 0, 33],
//     [5, 4, 9, 156, 2665, 0, 302],
//     [5, 4, 9, 160, 2740, 0, 60],
//     [5, 4, 10, 12, 356, 1, 15],
//     [5, 4, 10, 12, 2650, 1, 10],
//     [5, 4, 10, 76, 2650, 0, 7],
//     [5, 4, 10, 77, 2650, 1, 21],
//     [5, 4, 11, 88, 1169, 0, 5],
//     [5, 4, 11, 89, 1123, 0, 25],
//     [5, 4, 11, 89, 1169, 0, 26],
//     [5, 4, 11, 89, 1184, 0, 19],
//     [5, 4, 11, 89, 1185, 0, 88],
//     [5, 4, 11, 89, 1200, 0, 39],
//     [5, 4, 11, 89, 1224, 0, 9],
//     [5, 4, 11, 96, 1235, 0, 15],
//     [5, 4, 11, 96, 1236, 0, 29],
//     [5, 4, 11, 96, 1240, 0, 56],
//     [5, 4, 11, 105, 1455, 0, 95],
//     [5, 4, 11, 105, 1458, 0, 76],
//     [5, 4, 11, 105, 1462, 0, 10],
//     [5, 4, 11, 109, 1031, 0, 5],
//     [5, 4, 11, 109, 1508, 0, 317],
//     [5, 4, 11, 109, 1510, 0, 3],
//     [5, 4, 11, 123, 1162, 0, 6],
//     [5, 4, 11, 123, 2097, 0, 4],
//     [5, 4, 11, 162, 1931, 1, 45],
//     [5, 4, 11, 162, 1935, 1, 57],
//     [5, 4, 11, 162, 1960, 1, 5],
//     [5, 4, 11, 162, 1969, 1, 5],
//     [5, 4, 11, 162, 1981, 1, 33],
//     [5, 4, 11, 162, 1994, 1, 18],
//     [5, 4, 11, 162, 1995, 1, 12],
//     [5, 4, 11, 162, 2010, 1, 30],
//     [5, 4, 11, 162, 2053, 1, 38],
//     [5, 4, 11, 162, 2252, 1, 30],
//     [5, 4, 11, 162, 2429, 1, 15],
//     [5, 4, 11, 162, 2798, 1, 27],
//     [5, 4, 11, 162, 2816, 1, 9],
//     [5, 4, 11, 162, 2818, 1, 21],
//     [5, 4, 11, 162, 2828, 1, 10],
//     [5, 4, 11, 162, 2830, 1, 37],
//     [5, 4, 11, 162, 2850, 1, 5],
//   ],
// };

// const EAF_COLORS = {
//   EAF1: "#06b6d4",
//   EAF2: "#a855f7",
//   EAF3: "#14b8a6",
//   EAF4: "#ec4899",
//   Common: "#94a3b8",
// };
// const EAF_LABEL = {
//   EAF1: "EAF 1",
//   EAF2: "EAF 2",
//   EAF3: "EAF 3",
//   EAF4: "EAF 4",
//   Common: "Common/Unspecified",
// };
// const COL = {
//   cyan: "#22d3ee",
//   cyanDim: "#0e7490",
//   amber: "#f59e0b",
//   amberDim: "#92400e",
//   green: "#10b981",
//   red: "#ef4444",
//   border: "#1e293b",
//   borderBright: "#334155",
//   surface: "#0f172a",
//   surfaceLight: "#172033",
//   text: "#e2e8f0",
//   textMuted: "#94a3b8",
//   textDim: "#64748b",
// };

// const fmt = (n) => Math.round(n).toLocaleString("en-IN");
// const fmtK = (n) => {
//   const v = Math.round(n);
//   if (v >= 100000) return (v / 1000).toFixed(0) + "k";
//   if (v >= 1000) return (v / 1000).toFixed(1) + "k";
//   return String(v);
// };
// const pct = (n, d) => (d ? ((n / d) * 100).toFixed(1) + "%" : "0.0%");

// const ALL_ROWS = DATA.rows.map(([mi, eIdx, aIdx, dcIdx, rIdx, mg, min]) => ({
//   mi,
//   monthShort: DATA.months[mi],
//   monthLong: DATA.monthsLong[mi],
//   eaf: DATA.eafs[eIdx],
//   agency: DATA.agencies[aIdx],
//   delayCode: DATA.delayCodes[dcIdx],
//   reason: DATA.reasons[rIdx],
//   mgmt: mg === 1,
//   min,
// }));

// function useAnimatedNumber(target, duration = 700) {
//   const [value, setValue] = useState(target);
//   const startVal = useRef(target);
//   const startT = useRef(0);
//   const raf = useRef(null);

//   useEffect(() => {
//     startVal.current = value;
//     startT.current = performance.now();
//     cancelAnimationFrame(raf.current);
//     const tick = (now) => {
//       const t = Math.min((now - startT.current) / duration, 1);
//       const eased = 1 - Math.pow(1 - t, 3);
//       setValue(startVal.current + (target - startVal.current) * eased);
//       if (t < 1) raf.current = requestAnimationFrame(tick);
//     };
//     raf.current = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf.current);
//   }, [target, duration, value]);

//   return value;
// }

// function useClock() {
//   const [now, setNow] = useState(new Date());
//   useEffect(() => {
//     const id = setInterval(() => setNow(new Date()), 1000);
//     return () => clearInterval(id);
//   }, []);
//   return now;
// }

// function FilterChip({ active, onClick, label, color, count }) {
//   return (
//     <button
//       onClick={onClick}
//       className="group relative w-full text-left px-3 py-2 rounded transition-all"
//       style={{
//         background: active ? "rgba(34,211,238,0.08)" : "transparent",
//         border: active ? "1px solid rgba(34,211,238,0.4)" : "1px solid #1e293b",
//       }}
//     >
//       <div className="flex items-center justify-between gap-2">
//         <div className="flex items-center gap-2 min-w-0">
//           {color && (
//             <span
//               className="w-2 h-2 rounded-full flex-shrink-0"
//               style={{
//                 background: active ? color : "#334155",
//                 boxShadow: active ? `0 0 8px ${color}` : "none",
//               }}
//             />
//           )}
//           <span
//             className="text-xs uppercase tracking-wider truncate"
//             style={{
//               color: active ? COL.text : COL.textMuted,
//               fontFamily: "'Rajdhani', system-ui, sans-serif",
//               fontWeight: 600,
//               letterSpacing: "0.08em",
//             }}
//           >
//             {label}
//           </span>
//         </div>
//         {count != null && (
//           <span
//             className="text-[10px] font-mono"
//             style={{ color: active ? COL.cyan : COL.textDim }}
//           >
//             {count}
//           </span>
//         )}
//       </div>
//     </button>
//   );
// }

// function FilterSection({ title, children, action }) {
//   return (
//     <div className="space-y-2">
//       <div className="flex items-center justify-between">
//         <div
//           className="text-[10px] uppercase tracking-[0.2em]"
//           style={{
//             color: COL.textDim,
//             fontFamily: "'Rajdhani', system-ui, sans-serif",
//             fontWeight: 700,
//           }}
//         >
//           {title}
//         </div>
//         {action}
//       </div>
//       <div className="space-y-1">{children}</div>
//     </div>
//   );
// }

// const ActionBtn = ({ onClick, label }) => (
//   <button
//     onClick={onClick}
//     className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded hover:bg-slate-800 transition"
//     style={{
//       color: COL.cyan,
//       fontFamily: "'Rajdhani', system-ui, sans-serif",
//       fontWeight: 600,
//     }}
//   >
//     {label}
//   </button>
// );

// function Sidebar({
//   selMonths,
//   setSelMonths,
//   selEafs,
//   setSelEafs,
//   selAgencies,
//   setSelAgencies,
//   eafCounts,
//   agencyCounts,
// }) {
//   const toggleSet = (set, setter, value) => {
//     const next = new Set(set);
//     if (next.has(value)) next.delete(value);
//     else next.add(value);
//     setter(next);
//   };
//   const allSet = (items, setter) => setter(new Set(items));
//   const noneSet = (setter) => setter(new Set());

//   return (
//     <aside
//       className="w-72 sticky top-0 h-screen overflow-y-auto border-r flex-shrink-0"
//       style={{ background: "#0a0f1c", borderColor: COL.border }}
//     >
//       <div className="p-5 border-b" style={{ borderColor: COL.border }}>
//         <div className="flex items-center gap-2.5">
//           <div
//             className="w-9 h-9 rounded flex items-center justify-center"
//             style={{
//               background: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
//               boxShadow: "0 0 20px rgba(34,211,238,0.3)",
//             }}
//           >
//             <Factory size={20} className="text-slate-950" strokeWidth={2.5} />
//           </div>
//           <div>
//             <div
//               className="text-[10px] uppercase tracking-[0.2em]"
//               style={{
//                 color: COL.textDim,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 600,
//               }}
//             >
//               SMS Plant
//             </div>
//             <div
//               className="text-base"
//               style={{
//                 color: COL.text,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 700,
//                 letterSpacing: "0.02em",
//               }}
//             >
//               Delay Analytics
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="p-5 space-y-6">
//         <FilterSection
//           title="EAF Furnaces"
//           action={
//             <div className="flex gap-1">
//               <ActionBtn
//                 onClick={() => allSet(DATA.eafs, setSelEafs)}
//                 label="All"
//               />
//               <ActionBtn onClick={() => noneSet(setSelEafs)} label="None" />
//             </div>
//           }
//         >
//           {DATA.eafs.map((e) => (
//             <FilterChip
//               key={e}
//               active={selEafs.has(e)}
//               onClick={() => toggleSet(selEafs, setSelEafs, e)}
//               label={EAF_LABEL[e]}
//               color={EAF_COLORS[e]}
//               count={fmtK(eafCounts[e] || 0)}
//             />
//           ))}
//         </FilterSection>

//         <FilterSection
//           title="Months"
//           action={
//             <div className="flex gap-1">
//               <ActionBtn
//                 onClick={() => allSet(DATA.months, setSelMonths)}
//                 label="All"
//               />
//               <ActionBtn onClick={() => noneSet(setSelMonths)} label="None" />
//             </div>
//           }
//         >
//           <div className="grid grid-cols-2 gap-1">
//             {DATA.months.map((m) => (
//               <FilterChip
//                 key={m}
//                 active={selMonths.has(m)}
//                 onClick={() => toggleSet(selMonths, setSelMonths, m)}
//                 label={m}
//               />
//             ))}
//           </div>
//         </FilterSection>

//         <FilterSection
//           title="Agencies"
//           action={
//             <div className="flex gap-1">
//               <ActionBtn
//                 onClick={() => allSet(DATA.agencies, setSelAgencies)}
//                 label="All"
//               />
//               <ActionBtn onClick={() => noneSet(setSelAgencies)} label="None" />
//             </div>
//           }
//         >
//           {DATA.agencies.map((a) => (
//             <FilterChip
//               key={a}
//               active={selAgencies.has(a)}
//               onClick={() => toggleSet(selAgencies, setSelAgencies, a)}
//               label={a.replace(/_/g, " ")}
//               count={fmtK(agencyCounts[a] || 0)}
//             />
//           ))}
//         </FilterSection>

//         <div
//           className="p-3 rounded text-[10px] leading-relaxed"
//           style={{
//             background: "rgba(245,158,11,0.06)",
//             border: "1px solid rgba(245,158,11,0.2)",
//             color: COL.textMuted,
//           }}
//         >
//           <div
//             className="flex items-center gap-1.5 mb-1.5"
//             style={{
//               color: COL.amber,
//               fontFamily: "'Rajdhani', sans-serif",
//               fontWeight: 700,
//             }}
//           >
//             <AlertTriangle size={12} />
//             <span className="uppercase tracking-wider text-[10px]">
//               Mgmt Loss Logic
//             </span>
//           </div>
//           18 fixed delay heads + BF-Waiting_for_HM filtered by Torpedo
//           Placement, Way Bridge, Loco issues, or HM Shortage reasons.
//         </div>
//       </div>
//     </aside>
//   );
// }

// function LiveDot({ color = "#10b981" }) {
//   return (
//     <span className="relative inline-flex w-2 h-2">
//       <span
//         className="absolute inset-0 rounded-full"
//         style={{
//           background: color,
//           animation: "ping-dot 1.6s cubic-bezier(0,0,0.2,1) infinite",
//         }}
//       />
//       <span
//         className="relative inline-flex w-2 h-2 rounded-full"
//         style={{ background: color }}
//       />
//     </span>
//   );
// }

// function Header({ kpis, totalAll }) {
//   const now = useClock();
//   const time = now.toLocaleTimeString("en-IN", { hour12: false });
//   const date = now.toLocaleDateString("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
//   const coverage = totalAll ? (kpis.total / totalAll) * 100 : 0;

//   return (
//     <div
//       className="border-b sticky top-0 z-30 backdrop-blur"
//       style={{ background: "rgba(10,15,28,0.92)", borderColor: COL.border }}
//     >
//       <div className="px-6 py-3 flex items-center justify-between gap-6">
//         <div className="flex items-center gap-4">
//           <div>
//             <div
//               className="text-lg leading-none"
//               style={{
//                 color: COL.text,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 700,
//                 letterSpacing: "0.04em",
//               }}
//             >
//               PLANT OPERATIONS COMMAND CENTER
//             </div>
//             <div
//               className="text-[10px] uppercase tracking-[0.25em] mt-1"
//               style={{
//                 color: COL.textDim,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 600,
//               }}
//             >
//               EAF Delay & Management Loss Analysis · Apr 2025 — Mar 2026
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-5">
//           <div className="text-right">
//             <div
//               className="text-[10px] uppercase tracking-wider"
//               style={{
//                 color: COL.textDim,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 600,
//               }}
//             >
//               Coverage
//             </div>
//             <div
//               className="text-sm font-mono tabular-nums"
//               style={{
//                 color: COL.cyan,
//                 fontFamily: "'JetBrains Mono', monospace",
//               }}
//             >
//               {coverage.toFixed(1)}%
//             </div>
//           </div>
//           <div className="h-8 w-px" style={{ background: COL.border }} />
//           <div className="text-right">
//             <div
//               className="text-[10px] uppercase tracking-wider"
//               style={{
//                 color: COL.textDim,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 600,
//               }}
//             >
//               {date}
//             </div>
//             <div
//               className="text-sm font-mono tabular-nums"
//               style={{
//                 color: COL.text,
//                 fontFamily: "'JetBrains Mono', monospace",
//               }}
//             >
//               {time}
//             </div>
//           </div>
//           <div className="h-8 w-px" style={{ background: COL.border }} />
//           <div
//             className="flex items-center gap-2 px-3 py-1.5 rounded"
//             style={{
//               background: "rgba(16,185,129,0.1)",
//               border: "1px solid rgba(16,185,129,0.3)",
//             }}
//           >
//             <LiveDot color="#10b981" />
//             <span
//               className="text-[10px] uppercase tracking-[0.2em]"
//               style={{
//                 color: "#34d399",
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 700,
//               }}
//             >
//               Live
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function KPICard({ label, value, sub, icon: Icon, color, accent, trend }) {
//   const animVal = useAnimatedNumber(value);
//   return (
//     <div
//       className="relative rounded p-4 overflow-hidden"
//       style={{
//         background: "linear-gradient(135deg, #0f172a 0%, #131e36 100%)",
//         border: `1px solid ${COL.border}`,
//       }}
//     >
//       <div
//         className="absolute top-0 left-0 right-0 h-px"
//         style={{
//           background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
//         }}
//       />
//       <div className="flex items-start justify-between mb-3">
//         <div
//           className="text-[10px] uppercase tracking-[0.2em]"
//           style={{
//             color: COL.textDim,
//             fontFamily: "'Rajdhani', sans-serif",
//             fontWeight: 700,
//           }}
//         >
//           {label}
//         </div>
//         <div
//           className="w-7 h-7 rounded flex items-center justify-center"
//           style={{ background: `${accent}15`, border: `1px solid ${accent}30` }}
//         >
//           <Icon size={14} style={{ color: accent }} strokeWidth={2.2} />
//         </div>
//       </div>
//       <div
//         className="text-3xl tabular-nums leading-none"
//         style={{
//           color: color || COL.text,
//           fontFamily: "'JetBrains Mono', monospace",
//           fontWeight: 500,
//         }}
//       >
//         {fmt(animVal)}
//       </div>
//       <div className="flex items-center justify-between mt-2">
//         <div
//           className="text-[10px] uppercase tracking-wider"
//           style={{
//             color: COL.textMuted,
//             fontFamily: "'Rajdhani', sans-serif",
//             fontWeight: 600,
//           }}
//         >
//           {sub}
//         </div>
//         {trend != null && (
//           <div
//             className="text-[10px] tabular-nums"
//             style={{
//               color: accent,
//               fontFamily: "'JetBrains Mono', monospace",
//             }}
//           >
//             {trend}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// function KPIStrip({ kpis }) {
//   return (
//     <div className="grid grid-cols-4 gap-4">
//       <KPICard
//         label="Total Delay"
//         value={kpis.total}
//         sub="Minutes — All Sources"
//         icon={Sigma}
//         color={COL.text}
//         accent={COL.cyan}
//       />
//       <KPICard
//         label="Management Loss"
//         value={kpis.mgmt}
//         sub="Avoidable — 18 Heads"
//         icon={AlertTriangle}
//         color="#fbbf24"
//         accent={COL.amber}
//         trend={pct(kpis.mgmt, kpis.total) + " of total"}
//       />
//       <KPICard
//         label="Operational Loss"
//         value={kpis.oper}
//         sub="Process / Equipment"
//         icon={Cpu}
//         color="#67e8f9"
//         accent="#0ea5e9"
//         trend={pct(kpis.oper, kpis.total) + " of total"}
//       />
//       <KPICard
//         label="Loss Mix Ratio"
//         value={Math.round(kpis.mgmtPct * 100) / 100}
//         sub="Mgmt % of Total Delays"
//         icon={Target}
//         color={kpis.mgmtPct > 10 ? "#fb923c" : "#fbbf24"}
//         accent="#f97316"
//       />
//     </div>
//   );
// }

// function MiniBar({ value, max, color }) {
//   const w = max ? Math.min((value / max) * 100, 100) : 0;
//   return (
//     <div
//       className="h-1.5 rounded-full overflow-hidden"
//       style={{ background: "#1e293b" }}
//     >
//       <div
//         className="h-full rounded-full transition-all duration-700"
//         style={{
//           width: `${w}%`,
//           background: `linear-gradient(90deg, ${color}, ${color}aa)`,
//           boxShadow: `0 0 8px ${color}80`,
//         }}
//       />
//     </div>
//   );
// }

// function EAFCard({ eafKey, total, mgmt, isPlant, maxTotal }) {
//   const aTotal = useAnimatedNumber(total);
//   const aMgmt = useAnimatedNumber(mgmt);
//   const color = isPlant ? COL.cyan : EAF_COLORS[eafKey];
//   const label = isPlant ? "Plant Total" : EAF_LABEL[eafKey];
//   const sublabel = isPlant ? "Consolidated" : "Furnace";
//   const mgmtPct = total ? (mgmt / total) * 100 : 0;

//   return (
//     <div
//       className="relative rounded overflow-hidden"
//       style={{
//         background: isPlant
//           ? "linear-gradient(135deg, #0c1626 0%, #0f1f3d 100%)"
//           : "linear-gradient(135deg, #0f172a 0%, #131e36 100%)",
//         border: `1px solid ${isPlant ? "rgba(34,211,238,0.35)" : COL.border}`,
//         boxShadow: isPlant ? "0 0 24px rgba(34,211,238,0.08)" : "none",
//       }}
//     >
//       <div
//         className="absolute top-0 left-0 right-0 h-0.5"
//         style={{ background: color, opacity: 0.7 }}
//       />
//       <div className="p-4">
//         <div className="flex items-start justify-between mb-3">
//           <div>
//             <div className="flex items-center gap-1.5">
//               <span
//                 className="w-1.5 h-1.5 rounded-full"
//                 style={{ background: color, boxShadow: `0 0 6px ${color}` }}
//               />
//               <div
//                 className="text-[10px] uppercase tracking-[0.2em]"
//                 style={{
//                   color: COL.textDim,
//                   fontFamily: "'Rajdhani', sans-serif",
//                   fontWeight: 700,
//                 }}
//               >
//                 {sublabel}
//               </div>
//             </div>
//             <div
//               className="mt-1"
//               style={{
//                 color: COL.text,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 700,
//                 fontSize: "15px",
//                 letterSpacing: "0.02em",
//               }}
//             >
//               {label}
//             </div>
//           </div>
//           <div
//             className="w-7 h-7 rounded flex items-center justify-center"
//             style={{ background: `${color}15`, border: `1px solid ${color}30` }}
//           >
//             {isPlant ? (
//               <Factory size={14} style={{ color }} strokeWidth={2.2} />
//             ) : (
//               <Flame size={14} style={{ color }} strokeWidth={2.2} />
//             )}
//           </div>
//         </div>

//         <div className="space-y-1">
//           <div
//             className="text-2xl tabular-nums leading-none"
//             style={{
//               color: COL.text,
//               fontFamily: "'JetBrains Mono', monospace",
//               fontWeight: 500,
//             }}
//           >
//             {fmt(aTotal)}
//           </div>
//           <div
//             className="text-[9px] uppercase tracking-[0.2em]"
//             style={{
//               color: COL.textDim,
//               fontFamily: "'Rajdhani', sans-serif",
//               fontWeight: 600,
//             }}
//           >
//             min · total delay
//           </div>
//         </div>

//         <div className="mt-3 pt-3 border-t" style={{ borderColor: COL.border }}>
//           <div className="flex items-baseline justify-between mb-1.5">
//             <div className="flex items-center gap-1.5">
//               <AlertTriangle size={10} style={{ color: COL.amber }} />
//               <span
//                 className="text-[10px] uppercase tracking-wider"
//                 style={{
//                   color: COL.textMuted,
//                   fontFamily: "'Rajdhani', sans-serif",
//                   fontWeight: 600,
//                 }}
//               >
//                 Mgmt Loss
//               </span>
//             </div>
//             <span
//               className="text-[10px] tabular-nums"
//               style={{
//                 color: COL.amber,
//                 fontFamily: "'JetBrains Mono', monospace",
//               }}
//             >
//               {mgmtPct.toFixed(1)}%
//             </span>
//           </div>
//           <div className="flex items-baseline justify-between mb-2">
//             <span
//               className="text-base tabular-nums"
//               style={{
//                 color: "#fbbf24",
//                 fontFamily: "'JetBrains Mono', monospace",
//                 fontWeight: 500,
//               }}
//             >
//               {fmt(aMgmt)}
//             </span>
//             <span
//               className="text-[9px]"
//               style={{
//                 color: COL.textDim,
//                 fontFamily: "'JetBrains Mono', monospace",
//               }}
//             >
//               / {fmt(total - mgmt)} oper.
//             </span>
//           </div>
//           <MiniBar value={total} max={maxTotal} color={color} />
//         </div>
//       </div>
//     </div>
//   );
// }

// function EAFRow({ eafStats, total, mgmt }) {
//   const maxTotal = Math.max(...Object.values(eafStats).map((s) => s.total), 1);
//   return (
//     <div className="grid grid-cols-5 gap-4">
//       {DATA.eafs
//         .filter((e) => e !== "Common")
//         .map((e) => (
//           <EAFCard
//             key={e}
//             eafKey={e}
//             total={eafStats[e]?.total || 0}
//             mgmt={eafStats[e]?.mgmt || 0}
//             maxTotal={maxTotal}
//           />
//         ))}
//       <EAFCard
//         eafKey="Plant"
//         total={total}
//         mgmt={mgmt}
//         isPlant
//         maxTotal={total || 1}
//       />
//     </div>
//   );
// }

// function ChartCard({
//   title,
//   subtitle,
//   icon: Icon,
//   accent = COL.cyan,
//   children,
//   className = "",
//   actions,
// }) {
//   return (
//     <div
//       className={"rounded p-4 " + className}
//       style={{
//         background: "linear-gradient(135deg, #0f172a 0%, #111c30 100%)",
//         border: `1px solid ${COL.border}`,
//       }}
//     >
//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center gap-2.5">
//           <div
//             className="w-7 h-7 rounded flex items-center justify-center"
//             style={{
//               background: `${accent}15`,
//               border: `1px solid ${accent}30`,
//             }}
//           >
//             <Icon size={14} style={{ color: accent }} strokeWidth={2.2} />
//           </div>
//           <div>
//             <div
//               className="text-sm leading-tight"
//               style={{
//                 color: COL.text,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 700,
//                 letterSpacing: "0.02em",
//               }}
//             >
//               {title}
//             </div>
//             {subtitle && (
//               <div
//                 className="text-[10px] uppercase tracking-wider"
//                 style={{
//                   color: COL.textDim,
//                   fontFamily: "'Rajdhani', sans-serif",
//                   fontWeight: 600,
//                 }}
//               >
//                 {subtitle}
//               </div>
//             )}
//           </div>
//         </div>
//         {actions}
//       </div>
//       {children}
//     </div>
//   );
// }

// function CustomTooltip({
//   active,
//   payload,
//   label,
//   valueFmt = fmt,
//   suffix = " min",
// }) {
//   if (!active || !payload || !payload.length) return null;
//   return (
//     <div
//       className="rounded p-2.5 text-xs shadow-2xl"
//       style={{
//         background: "rgba(10,15,28,0.96)",
//         border: `1px solid ${COL.borderBright}`,
//         backdropFilter: "blur(8px)",
//       }}
//     >
//       {label && (
//         <div
//           className="mb-1.5 pb-1.5 border-b text-[10px] uppercase tracking-wider"
//           style={{
//             color: COL.textMuted,
//             borderColor: COL.border,
//             fontFamily: "'Rajdhani', sans-serif",
//             fontWeight: 700,
//           }}
//         >
//           {label}
//         </div>
//       )}
//       {payload.map((p, i) => (
//         <div key={i} className="flex items-center gap-2 py-0.5">
//           <span
//             className="w-2 h-2 rounded-full flex-shrink-0"
//             style={{
//               background: p.color || p.payload?.fill,
//               boxShadow: `0 0 4px ${p.color || p.payload?.fill}`,
//             }}
//           />
//           <span
//             className="text-[11px]"
//             style={{
//               color: COL.textMuted,
//               fontFamily: "'Rajdhani', sans-serif",
//               fontWeight: 600,
//             }}
//           >
//             {p.name}:
//           </span>
//           <span
//             className="ml-auto tabular-nums"
//             style={{
//               color: COL.text,
//               fontFamily: "'JetBrains Mono', monospace",
//             }}
//           >
//             {valueFmt(p.value)}
//             {p.unit || suffix}
//           </span>
//         </div>
//       ))}
//     </div>
//   );
// }

// function MonthlyTrend({ data }) {
//   return (
//     <ChartCard
//       title="Monthly Delay Trend"
//       subtitle="Operational vs Management Loss · Stacked"
//       icon={BarChart3}
//       accent={COL.cyan}
//     >
//       <div className="h-72">
//         <ResponsiveContainer>
//           <AreaChart
//             data={data}
//             margin={{ top: 5, right: 12, bottom: 0, left: 0 }}
//           >
//             <defs>
//               <linearGradient id="gradOper" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="0%" stopColor={COL.cyan} stopOpacity={0.55} />
//                 <stop offset="100%" stopColor={COL.cyan} stopOpacity={0.05} />
//               </linearGradient>
//               <linearGradient id="gradMgmt" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="0%" stopColor={COL.amber} stopOpacity={0.7} />
//                 <stop offset="100%" stopColor={COL.amber} stopOpacity={0.1} />
//               </linearGradient>
//             </defs>
//             <CartesianGrid
//               stroke={COL.border}
//               strokeDasharray="2 4"
//               vertical={false}
//             />
//             <XAxis
//               dataKey="month"
//               stroke={COL.textDim}
//               tick={{
//                 fill: COL.textMuted,
//                 fontSize: 11,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//               tickLine={false}
//               axisLine={{ stroke: COL.border }}
//             />
//             <YAxis
//               stroke={COL.textDim}
//               tick={{
//                 fill: COL.textMuted,
//                 fontSize: 11,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//               tickLine={false}
//               axisLine={{ stroke: COL.border }}
//               tickFormatter={fmtK}
//             />
//             <Tooltip
//               content={<CustomTooltip />}
//               cursor={{ stroke: COL.cyan, strokeOpacity: 0.3 }}
//             />
//             <Area
//               type="monotone"
//               dataKey="oper"
//               stackId="1"
//               stroke={COL.cyan}
//               strokeWidth={2}
//               fill="url(#gradOper)"
//               name="Operational"
//               animationDuration={700}
//             />
//             <Area
//               type="monotone"
//               dataKey="mgmt"
//               stackId="1"
//               stroke={COL.amber}
//               strokeWidth={2}
//               fill="url(#gradMgmt)"
//               name="Management"
//               animationDuration={700}
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//     </ChartCard>
//   );
// }

// function DelayCodePareto({ data }) {
//   return (
//     <ChartCard
//       title="Top Delay Codes — Pareto"
//       subtitle="Total minutes with mgmt loss share & cumulative %"
//       icon={Activity}
//       accent={COL.cyan}
//       className="col-span-2"
//     >
//       <div className="h-80">
//         <ResponsiveContainer>
//           <ComposedChart
//             data={data}
//             margin={{ top: 8, right: 12, bottom: 60, left: 0 }}
//           >
//             <CartesianGrid
//               stroke={COL.border}
//               strokeDasharray="2 4"
//               vertical={false}
//             />
//             <XAxis
//               dataKey="code"
//               stroke={COL.textDim}
//               tick={{
//                 fill: COL.textMuted,
//                 fontSize: 10,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//               tickLine={false}
//               axisLine={{ stroke: COL.border }}
//               angle={-32}
//               textAnchor="end"
//               interval={0}
//               height={70}
//             />
//             <YAxis
//               yAxisId="left"
//               stroke={COL.textDim}
//               tick={{
//                 fill: COL.textMuted,
//                 fontSize: 10,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//               tickLine={false}
//               axisLine={{ stroke: COL.border }}
//               tickFormatter={fmtK}
//             />
//             <YAxis
//               yAxisId="right"
//               orientation="right"
//               domain={[0, 100]}
//               stroke={COL.textDim}
//               tick={{
//                 fill: COL.textMuted,
//                 fontSize: 10,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//               tickLine={false}
//               axisLine={{ stroke: COL.border }}
//               tickFormatter={(v) => v + "%"}
//             />
//             <Tooltip
//               content={<CustomTooltip />}
//               cursor={{ fill: "rgba(34,211,238,0.06)" }}
//             />
//             <Bar
//               yAxisId="left"
//               dataKey="oper"
//               stackId="b"
//               fill={COL.cyan}
//               name="Operational"
//               animationDuration={700}
//               radius={[0, 0, 0, 0]}
//             />
//             <Bar
//               yAxisId="left"
//               dataKey="mgmt"
//               stackId="b"
//               fill={COL.amber}
//               name="Management"
//               animationDuration={700}
//               radius={[3, 3, 0, 0]}
//             />
//             <Line
//               yAxisId="right"
//               type="monotone"
//               dataKey="cumPct"
//               stroke="#fb7185"
//               strokeWidth={2}
//               dot={{ fill: "#fb7185", r: 3, strokeWidth: 0 }}
//               activeDot={{ r: 5 }}
//               name="Cumulative %"
//               unit="%"
//               animationDuration={900}
//             />
//           </ComposedChart>
//         </ResponsiveContainer>
//       </div>
//     </ChartCard>
//   );
// }

// function AgencyDonut({ data, total }) {
//   const palette = [
//     "#22d3ee",
//     "#a855f7",
//     "#14b8a6",
//     "#ec4899",
//     "#f59e0b",
//     "#3b82f6",
//     "#84cc16",
//     "#f97316",
//     "#06b6d4",
//     "#8b5cf6",
//     "#ef4444",
//     "#94a3b8",
//   ];
//   const top = data.slice(0, 8);
//   const otherSum = data.slice(8).reduce((s, x) => s + x.value, 0);
//   const chart =
//     otherSum > 0 ? [...top, { name: "Other", value: otherSum }] : top;

//   return (
//     <ChartCard
//       title="Agency Breakdown"
//       subtitle="Loss distribution by responsible team"
//       icon={Users}
//       accent="#a855f7"
//     >
//       <div className="h-80 relative">
//         <ResponsiveContainer>
//           <PieChart>
//             <Tooltip content={<CustomTooltip />} />
//             <Pie
//               data={chart}
//               dataKey="value"
//               nameKey="name"
//               cx="50%"
//               cy="50%"
//               innerRadius={62}
//               outerRadius={110}
//               paddingAngle={2}
//               animationDuration={800}
//               stroke="#0f172a"
//               strokeWidth={2}
//             >
//               {chart.map((_, i) => (
//                 <Cell key={i} fill={palette[i % palette.length]} />
//               ))}
//             </Pie>
//           </PieChart>
//         </ResponsiveContainer>
//         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//           <div className="text-center">
//             <div
//               className="text-[10px] uppercase tracking-[0.2em]"
//               style={{
//                 color: COL.textDim,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 700,
//               }}
//             >
//               Total
//             </div>
//             <div
//               className="text-2xl tabular-nums leading-none mt-1"
//               style={{
//                 color: COL.text,
//                 fontFamily: "'JetBrains Mono', monospace",
//                 fontWeight: 500,
//               }}
//             >
//               {fmtK(total)}
//             </div>
//             <div
//               className="text-[10px] uppercase tracking-wider mt-0.5"
//               style={{
//                 color: COL.textDim,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 600,
//               }}
//             >
//               minutes
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
//         {chart.slice(0, 8).map((d, i) => (
//           <div key={d.name} className="flex items-center gap-1.5 text-[10px]">
//             <span
//               className="w-2 h-2 rounded-full flex-shrink-0"
//               style={{ background: palette[i % palette.length] }}
//             />
//             <span
//               className="truncate"
//               style={{
//                 color: COL.textMuted,
//                 fontFamily: "'Rajdhani', sans-serif",
//                 fontWeight: 600,
//               }}
//             >
//               {d.name.replace(/_/g, " ")}
//             </span>
//             <span
//               className="ml-auto tabular-nums flex-shrink-0"
//               style={{
//                 color: COL.text,
//                 fontFamily: "'JetBrains Mono', monospace",
//               }}
//             >
//               {fmtK(d.value)}
//             </span>
//           </div>
//         ))}
//       </div>
//     </ChartCard>
//   );
// }

// function TopReasons({ data }) {
//   const max = Math.max(...data.map((d) => d.total), 1);
//   return (
//     <ChartCard
//       title="Top Root Cause Reasons"
//       subtitle="Granular breakdown — operational + mgmt loss split"
//       icon={AlertCircle}
//       accent="#fb923c"
//     >
//       <div className="space-y-2">
//         {data.length === 0 && (
//           <div
//             className="text-center py-12 text-sm"
//             style={{ color: COL.textDim }}
//           >
//             No data for current filter selection.
//           </div>
//         )}
//         {data.map((d, i) => {
//           const operPart = d.total - d.mgmt;
//           const operW = (operPart / max) * 100;
//           const mgmtW = (d.mgmt / max) * 100;
//           return (
//             <div key={d.reason + i} className="group">
//               <div className="flex items-baseline justify-between mb-1 gap-2">
//                 <span
//                   className="text-xs truncate flex-1"
//                   style={{
//                     color: COL.text,
//                     fontFamily: "'Rajdhani', sans-serif",
//                     fontWeight: 600,
//                   }}
//                   title={d.reason}
//                 >
//                   {d.reason}
//                 </span>
//                 <span
//                   className="text-xs tabular-nums flex-shrink-0"
//                   style={{
//                     color: d.mgmt > 0 ? COL.amber : COL.cyan,
//                     fontFamily: "'JetBrains Mono', monospace",
//                   }}
//                 >
//                   {fmt(d.total)}
//                 </span>
//               </div>
//               <div
//                 className="flex h-2 rounded-full overflow-hidden"
//                 style={{ background: "#0a1020" }}
//               >
//                 <div
//                   className="transition-all duration-700"
//                   style={{
//                     width: `${operW}%`,
//                     background: `linear-gradient(90deg, ${COL.cyan}, ${COL.cyan}aa)`,
//                   }}
//                 />
//                 <div
//                   className="transition-all duration-700"
//                   style={{
//                     width: `${mgmtW}%`,
//                     background: `linear-gradient(90deg, ${COL.amber}, #fbbf24)`,
//                     boxShadow: d.mgmt > 0 ? `0 0 6px ${COL.amber}80` : "none",
//                   }}
//                 />
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </ChartCard>
//   );
// }

// function Heatmap({ grid, eafsActive, monthsActive }) {
//   const allValues = [];
//   Object.values(grid).forEach((row) => row.forEach((v) => allValues.push(v)));
//   const max = Math.max(...allValues, 1);

//   const intensity = (v) => {
//     if (v === 0) return { bg: "#0a1020", fg: COL.textDim };
//     const r = v / max;
//     const t = Math.pow(r, 0.5);
//     const alpha = 0.15 + t * 0.75;
//     return {
//       bg: `rgba(34, 211, 238, ${alpha})`,
//       fg: t > 0.55 ? "#0a1020" : COL.text,
//       glow: t > 0.7 ? `0 0 8px rgba(34,211,238,${t * 0.6})` : "none",
//     };
//   };

//   return (
//     <ChartCard
//       title="EAF × Month Heatmap"
//       subtitle="Total delay intensity per furnace per month"
//       icon={Layers}
//       accent="#22d3ee"
//     >
//       <div className="overflow-x-auto">
//         <table
//           className="w-full border-separate"
//           style={{ borderSpacing: "3px" }}
//         >
//           <thead>
//             <tr>
//               <th className="w-24"></th>
//               {DATA.months.map((m) => (
//                 <th
//                   key={m}
//                   className="text-[9px] uppercase tracking-wider pb-1"
//                   style={{
//                     color: monthsActive.has(m) ? COL.textMuted : COL.textDim,
//                     fontFamily: "'Rajdhani', sans-serif",
//                     fontWeight: 700,
//                     opacity: monthsActive.has(m) ? 1 : 0.4,
//                   }}
//                 >
//                   {m.split("-")[0]}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {DATA.eafs.map((e) => (
//               <tr key={e}>
//                 <td
//                   className="text-[10px] uppercase tracking-wider pr-2 text-right"
//                   style={{
//                     color: eafsActive.has(e) ? COL.text : COL.textDim,
//                     fontFamily: "'Rajdhani', sans-serif",
//                     fontWeight: 700,
//                     opacity: eafsActive.has(e) ? 1 : 0.4,
//                   }}
//                 >
//                   <div className="flex items-center justify-end gap-1.5">
//                     <span
//                       className="w-1.5 h-1.5 rounded-full"
//                       style={{ background: EAF_COLORS[e] }}
//                     />
//                     {EAF_LABEL[e].replace("/Unspecified", "")}
//                   </div>
//                 </td>
//                 {grid[e].map((v, i) => {
//                   const isActive =
//                     eafsActive.has(e) && monthsActive.has(DATA.months[i]);
//                   const style = intensity(isActive ? v : 0);
//                   return (
//                     <td key={i} className="p-0">
//                       <div
//                         className="h-9 rounded flex items-center justify-center text-[10px] tabular-nums transition-all duration-500"
//                         style={{
//                           background: isActive ? style.bg : "#0a1020",
//                           color: isActive ? style.fg : COL.textDim,
//                           boxShadow: isActive ? style.glow : "none",
//                           fontFamily: "'JetBrains Mono', monospace",
//                           opacity: isActive ? 1 : 0.4,
//                         }}
//                         title={`${EAF_LABEL[e]} · ${DATA.monthsLong[i]}: ${fmt(
//                           v
//                         )} min`}
//                       >
//                         {v >= 1000 ? fmtK(v) : v > 0 ? v : "—"}
//                       </div>
//                     </td>
//                   );
//                 })}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       <div
//         className="flex items-center gap-2 mt-3 pt-3 border-t"
//         style={{ borderColor: COL.border }}
//       >
//         <span
//           className="text-[10px] uppercase tracking-wider"
//           style={{
//             color: COL.textDim,
//             fontFamily: "'Rajdhani', sans-serif",
//             fontWeight: 600,
//           }}
//         >
//           Low
//         </span>
//         <div
//           className="flex-1 h-1.5 rounded-full"
//           style={{
//             background:
//               "linear-gradient(90deg, rgba(34,211,238,0.15), rgba(34,211,238,0.95))",
//           }}
//         />
//         <span
//           className="text-[10px] uppercase tracking-wider"
//           style={{
//             color: COL.cyan,
//             fontFamily: "'Rajdhani', sans-serif",
//             fontWeight: 600,
//           }}
//         >
//           High · {fmtK(max)} min
//         </span>
//       </div>
//     </ChartCard>
//   );
// }

// function EAFComparisonChart({ eafStats }) {
//   const data = DATA.eafs.map((e) => ({
//     eaf: EAF_LABEL[e].replace("/Unspecified", "*"),
//     oper: (eafStats[e]?.total || 0) - (eafStats[e]?.mgmt || 0),
//     mgmt: eafStats[e]?.mgmt || 0,
//     color: EAF_COLORS[e],
//   }));

//   return (
//     <ChartCard
//       title="Furnace-wise Comparison"
//       subtitle="Total minutes split by loss type"
//       icon={Gauge}
//       accent="#14b8a6"
//     >
//       <div className="h-72">
//         <ResponsiveContainer>
//           <BarChart
//             data={data}
//             margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
//           >
//             <CartesianGrid
//               stroke={COL.border}
//               strokeDasharray="2 4"
//               vertical={false}
//             />
//             <XAxis
//               dataKey="eaf"
//               stroke={COL.textDim}
//               tick={{
//                 fill: COL.textMuted,
//                 fontSize: 11,
//                 fontFamily: "Rajdhani, sans-serif",
//                 fontWeight: 600,
//               }}
//               tickLine={false}
//               axisLine={{ stroke: COL.border }}
//             />
//             <YAxis
//               stroke={COL.textDim}
//               tick={{
//                 fill: COL.textMuted,
//                 fontSize: 10,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//               tickLine={false}
//               axisLine={{ stroke: COL.border }}
//               tickFormatter={fmtK}
//             />
//             <Tooltip
//               content={<CustomTooltip />}
//               cursor={{ fill: "rgba(34,211,238,0.06)" }}
//             />
//             <Bar
//               dataKey="oper"
//               stackId="x"
//               fill={COL.cyan}
//               name="Operational"
//               animationDuration={700}
//             />
//             <Bar
//               dataKey="mgmt"
//               stackId="x"
//               fill={COL.amber}
//               name="Management"
//               animationDuration={700}
//               radius={[4, 4, 0, 0]}
//             />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </ChartCard>
//   );
// }

// function FilterStatusBar({
//   selMonths,
//   selEafs,
//   selAgencies,
//   totalMinutes,
//   allTotalMinutes,
// }) {
//   const totalFilters =
//     DATA.months.length + DATA.eafs.length + DATA.agencies.length;
//   const activeFilters = selMonths.size + selEafs.size + selAgencies.size;
//   const allActive = activeFilters === totalFilters;

//   return (
//     <div
//       className="flex items-center gap-3 px-4 py-2 rounded text-xs"
//       style={{
//         background: "rgba(34,211,238,0.04)",
//         border: `1px solid ${COL.border}`,
//       }}
//     >
//       <Filter size={13} style={{ color: COL.cyan }} />
//       <span
//         className="text-[10px] uppercase tracking-[0.15em]"
//         style={{
//           color: COL.textMuted,
//           fontFamily: "Rajdhani, sans-serif",
//           fontWeight: 700,
//         }}
//       >
//         {allActive ? "All data shown" : "Active Filters"}
//       </span>
//       {!allActive && (
//         <div className="flex items-center gap-2 flex-wrap">
//           {selEafs.size < DATA.eafs.length && (
//             <span
//               className="px-2 py-0.5 rounded text-[10px] tabular-nums"
//               style={{
//                 background: "rgba(34,211,238,0.08)",
//                 color: COL.cyan,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//             >
//               {selEafs.size}/{DATA.eafs.length} EAFs
//             </span>
//           )}
//           {selMonths.size < DATA.months.length && (
//             <span
//               className="px-2 py-0.5 rounded text-[10px] tabular-nums"
//               style={{
//                 background: "rgba(34,211,238,0.08)",
//                 color: COL.cyan,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//             >
//               {selMonths.size}/12 Months
//             </span>
//           )}
//           {selAgencies.size < DATA.agencies.length && (
//             <span
//               className="px-2 py-0.5 rounded text-[10px] tabular-nums"
//               style={{
//                 background: "rgba(34,211,238,0.08)",
//                 color: COL.cyan,
//                 fontFamily: "JetBrains Mono, monospace",
//               }}
//             >
//               {selAgencies.size}/{DATA.agencies.length} Agencies
//             </span>
//           )}
//         </div>
//       )}
//       <div className="ml-auto flex items-center gap-3">
//         <span
//           className="text-[10px] uppercase tracking-wider"
//           style={{
//             color: COL.textDim,
//             fontFamily: "Rajdhani, sans-serif",
//             fontWeight: 600,
//           }}
//         >
//           Showing
//         </span>
//         <span
//           className="tabular-nums"
//           style={{ color: COL.cyan, fontFamily: "JetBrains Mono, monospace" }}
//         >
//           {fmt(totalMinutes)}
//         </span>
//         <span
//           style={{ color: COL.textDim, fontFamily: "Rajdhani, sans-serif" }}
//         >
//           /
//         </span>
//         <span
//           className="tabular-nums"
//           style={{
//             color: COL.textMuted,
//             fontFamily: "JetBrains Mono, monospace",
//           }}
//         >
//           {fmt(allTotalMinutes)}
//         </span>
//         <span
//           className="text-[10px] uppercase tracking-wider"
//           style={{
//             color: COL.textDim,
//             fontFamily: "Rajdhani, sans-serif",
//             fontWeight: 600,
//           }}
//         >
//           minutes
//         </span>
//       </div>
//     </div>
//   );
// }

// export default function App() {
//   const [selMonths, setSelMonths] = useState(new Set(DATA.months));
//   const [selEafs, setSelEafs] = useState(new Set(DATA.eafs));
//   const [selAgencies, setSelAgencies] = useState(new Set(DATA.agencies));

//   const filtered = useMemo(
//     () =>
//       ALL_ROWS.filter(
//         (r) =>
//           selMonths.has(r.monthShort) &&
//           selEafs.has(r.eaf) &&
//           selAgencies.has(r.agency)
//       ),
//     [selMonths, selEafs, selAgencies]
//   );

//   const kpis = useMemo(() => {
//     let total = 0,
//       mgmt = 0;
//     for (const r of filtered) {
//       total += r.min;
//       if (r.mgmt) mgmt += r.min;
//     }
//     return {
//       total,
//       mgmt,
//       oper: total - mgmt,
//       mgmtPct: total ? (mgmt / total) * 100 : 0,
//     };
//   }, [filtered]);

//   const eafStats = useMemo(() => {
//     const result = {};
//     for (const e of DATA.eafs) result[e] = { total: 0, mgmt: 0 };
//     for (const r of filtered) {
//       result[r.eaf].total += r.min;
//       if (r.mgmt) result[r.eaf].mgmt += r.min;
//     }
//     return result;
//   }, [filtered]);

//   const monthlyData = useMemo(() => {
//     const arr = DATA.months.map((m, i) => ({
//       month: m,
//       monthLong: DATA.monthsLong[i],
//       total: 0,
//       mgmt: 0,
//       oper: 0,
//     }));
//     for (const r of filtered) {
//       const e = arr[r.mi];
//       e.total += r.min;
//       if (r.mgmt) e.mgmt += r.min;
//       else e.oper += r.min;
//     }
//     return arr.filter((d) => selMonths.has(d.month));
//   }, [filtered, selMonths]);

//   const topCodes = useMemo(() => {
//     const map = new Map();

//     for (const r of filtered) {
//       let e = map.get(r.delayCode);
//       if (!e) {
//         e = { code: r.delayCode, total: 0, mgmt: 0 };
//         map.set(r.delayCode, e);
//       }
//       e.total += r.min;
//       if (r.mgmt) e.mgmt += r.min;
//     }

//     const arr = [...map.values()]
//       .sort((a, b) => b.total - a.total)
//       .slice(0, 10)
//       .map((x) => ({
//         ...x,
//         oper: x.total - x.mgmt,
//       }));

//     const grand = arr.reduce((s, x) => s + x.total, 0);

//     // ✅ Fully immutable
//     return arr.reduce(
//       (acc, x) => {
//         const newCum = acc.running + x.total;

//         acc.result.push({
//           ...x,
//           cumPct: grand ? (newCum / grand) * 100 : 0,
//         });

//         return {
//           running: newCum,
//           result: acc.result,
//         };
//       },
//       { running: 0, result: [] }
//     ).result;
//   }, [filtered]);

//   const agencyData = useMemo(() => {
//     const map = new Map();
//     for (const r of filtered)
//       map.set(r.agency, (map.get(r.agency) || 0) + r.min);
//     return [...map.entries()]
//       .map(([name, value]) => ({ name, value }))
//       .sort((a, b) => b.value - a.value);
//   }, [filtered]);

//   const topReasons = useMemo(() => {
//     const map = new Map();
//     for (const r of filtered) {
//       let e = map.get(r.reason);
//       if (!e) {
//         e = { reason: r.reason, total: 0, mgmt: 0 };
//         map.set(r.reason, e);
//       }
//       e.total += r.min;
//       if (r.mgmt) e.mgmt += r.min;
//     }
//     return [...map.values()].sort((a, b) => b.total - a.total).slice(0, 12);
//   }, [filtered]);

//   const heatmap = useMemo(() => {
//     const grid = {};
//     for (const e of DATA.eafs) grid[e] = DATA.months.map(() => 0);
//     for (const r of ALL_ROWS) grid[r.eaf][r.mi] += r.min;
//     return grid;
//   }, []);

//   const eafCounts = useMemo(() => {
//     const obj = {};
//     for (const e of DATA.eafs) obj[e] = 0;
//     for (const r of ALL_ROWS) obj[r.eaf] += r.min;
//     return obj;
//   }, []);
//   const monthCounts = useMemo(() => {
//     const obj = {};
//     for (const r of ALL_ROWS)
//       obj[r.monthShort] = (obj[r.monthShort] || 0) + r.min;
//     return obj;
//   }, []);
//   const agencyCounts = useMemo(() => {
//     const obj = {};
//     for (const r of ALL_ROWS) obj[r.agency] = (obj[r.agency] || 0) + r.min;
//     return obj;
//   }, []);

//   return (
//     <div
//       className="min-h-screen flex"
//       style={{
//         background: "#070b14",
//         color: COL.text,
//         fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
//       }}
//     >
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');

//         @keyframes ping-dot {
//           0% { transform: scale(1); opacity: 0.9; }
//           75%, 100% { transform: scale(2.4); opacity: 0; }
//         }
//         @keyframes scan-line {
//           0% { transform: translateY(0); opacity: 0; }
//           15% { opacity: 0.4; }
//           50% { opacity: 0.4; }
//           100% { transform: translateY(800px); opacity: 0; }
//         }
//         body { background: #070b14; }
//         .scada-grid {
//           background-image:
//             linear-gradient(rgba(34, 211, 238, 0.025) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(34, 211, 238, 0.025) 1px, transparent 1px);
//           background-size: 48px 48px;
//         }
//         ::-webkit-scrollbar { width: 8px; height: 8px; }
//         ::-webkit-scrollbar-track { background: #0a0f1c; }
//         ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 4px; }
//         ::-webkit-scrollbar-thumb:hover { background: #334155; }
//       `}</style>

//       <Sidebar
//         selMonths={selMonths}
//         setSelMonths={setSelMonths}
//         selEafs={selEafs}
//         setSelEafs={setSelEafs}
//         selAgencies={selAgencies}
//         setSelAgencies={setSelAgencies}
//         eafCounts={eafCounts}
//         monthCounts={monthCounts}
//         agencyCounts={agencyCounts}
//       />

//       <main className="flex-1 min-w-0 scada-grid">
//         <Header kpis={kpis} totalAll={DATA.totals.all} />

//         <div className="px-6 py-5 space-y-5">
//           <FilterStatusBar
//             selMonths={selMonths}
//             selEafs={selEafs}
//             selAgencies={selAgencies}
//             totalMinutes={kpis.total}
//             allTotalMinutes={DATA.totals.all}
//           />

//           <KPIStrip kpis={kpis} />

//           <div>
//             <div className="flex items-baseline justify-between mb-3">
//               <div>
//                 <div
//                   className="text-base"
//                   style={{
//                     color: COL.text,
//                     fontFamily: "Rajdhani, sans-serif",
//                     fontWeight: 700,
//                     letterSpacing: "0.02em",
//                   }}
//                 >
//                   Furnace Status — Live
//                 </div>
//                 <div
//                   className="text-[10px] uppercase tracking-wider"
//                   style={{
//                     color: COL.textDim,
//                     fontFamily: "Rajdhani, sans-serif",
//                     fontWeight: 600,
//                   }}
//                 >
//                   Per-EAF total / management loss · consolidated plant on right
//                 </div>
//               </div>
//               <LiveDot color={COL.cyan} />
//             </div>
//             <EAFRow eafStats={eafStats} total={kpis.total} mgmt={kpis.mgmt} />
//           </div>

//           <MonthlyTrend data={monthlyData} />

//           <div className="grid grid-cols-3 gap-5">
//             <DelayCodePareto data={topCodes} />
//             <AgencyDonut data={agencyData} total={kpis.total} />
//           </div>

//           <div className="grid grid-cols-2 gap-5">
//             <TopReasons data={topReasons} />
//             <EAFComparisonChart eafStats={eafStats} />
//           </div>

//           <Heatmap
//             grid={heatmap}
//             eafsActive={selEafs}
//             monthsActive={selMonths}
//           />

//           <div
//             className="flex items-center justify-between text-[10px] uppercase tracking-wider pt-4 pb-6 border-t"
//             style={{
//               color: COL.textDim,
//               borderColor: COL.border,
//               fontFamily: "Rajdhani, sans-serif",
//               fontWeight: 600,
//             }}
//           >
//             <span>
//               SMS Plant Delay Analytics · Data: Apr 2025 — Mar 2026 ·{" "}
//               {fmt(DATA.totals.all)} minutes annual
//             </span>
//             <span>
//               18 Mgmt Heads + BF-Waiting Reason Logic · {fmt(DATA.totals.mgmt)}{" "}
//               mgmt loss minutes baseline
//             </span>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

import { useState, useMemo, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Sector,
  ComposedChart,
  Line,
} from "recharts";
import {
  Factory,
  Activity,
  Clock,
  AlertTriangle,
  IndianRupee,
  TrendingDown,
  Layers,
  Workflow,
  RotateCcw,
  Filter,
  Flame,
  ChevronRight,
  Gauge,
  Pickaxe,
  Package,
  X,
} from "lucide-react";

const DATASET = JSON.parse(
  `{"months":["Apr-25","May-25","Jun-25","Jul-25","Aug-25","Sep-25","Oct-25","Nov-25","Dec-25","Jan-26","Feb-26","Mar-26"],"eafs":["EAF-1","EAF-2","EAF-3","EAF-4"],"monthly":[{"month":"Apr-25","totalDelay":29745,"mgmtDelay":1391,"nonMgmtDelay":28354,"effLossINR":1593424044,"mgmtLossINR":74515140,"nonMgmtLossINR":1518908904,"actualLM":272011.2,"optLM":328569.7,"prodLoss":56558.5,"util":0.8279,"costPerDelayMin":53569},{"month":"May-25","totalDelay":50146,"mgmtDelay":519,"nonMgmtDelay":49627,"effLossINR":2396660043,"mgmtLossINR":24804901,"nonMgmtLossINR":2371855142,"actualLM":219351.4,"optLM":305008.7,"prodLoss":85657.3,"util":0.7192,"costPerDelayMin":47794},{"month":"Jun-25","totalDelay":32555,"mgmtDelay":1311,"nonMgmtDelay":31244,"effLossINR":1285830184,"mgmtLossINR":51780782,"nonMgmtLossINR":1234049402,"actualLM":195785.0,"optLM":241232.4,"prodLoss":45447.5,"util":0.8116,"costPerDelayMin":39497},{"month":"Jul-25","totalDelay":49189,"mgmtDelay":1431,"nonMgmtDelay":47758,"effLossINR":2537030447,"mgmtLossINR":73806960,"nonMgmtLossINR":2463223487,"actualLM":233990.4,"optLM":322957.5,"prodLoss":88967.0,"util":0.7245,"costPerDelayMin":51577},{"month":"Aug-25","totalDelay":37063,"mgmtDelay":1339,"nonMgmtDelay":35724,"effLossINR":1944841115,"mgmtLossINR":70262587,"nonMgmtLossINR":1874578528,"actualLM":261737.7,"optLM":330296.0,"prodLoss":68558.2,"util":0.7924,"costPerDelayMin":52474},{"month":"Sep-25","totalDelay":31754,"mgmtDelay":2452,"nonMgmtDelay":29302,"effLossINR":1662806198,"mgmtLossINR":128399597,"nonMgmtLossINR":1534406601,"actualLM":261264.9,"optLM":320084.1,"prodLoss":58819.2,"util":0.8162,"costPerDelayMin":52365},{"month":"Oct-25","totalDelay":32983,"mgmtDelay":1048,"nonMgmtDelay":31935,"effLossINR":1622374286,"mgmtLossINR":51549230,"nonMgmtLossINR":1570825056,"actualLM":252618.7,"optLM":309853.8,"prodLoss":57235.2,"util":0.8153,"costPerDelayMin":49188},{"month":"Nov-25","totalDelay":32703,"mgmtDelay":903,"nonMgmtDelay":31800,"effLossINR":1702056988,"mgmtLossINR":46997445,"nonMgmtLossINR":1655059543,"actualLM":258504.1,"optLM":318847.0,"prodLoss":60342.9,"util":0.8107,"costPerDelayMin":52046},{"month":"Dec-25","totalDelay":33357,"mgmtDelay":1548,"nonMgmtDelay":31809,"effLossINR":1763889750,"mgmtLossINR":81856922,"nonMgmtLossINR":1682032828,"actualLM":271287.4,"optLM":333609.3,"prodLoss":62321.9,"util":0.8132,"costPerDelayMin":52879},{"month":"Jan-26","totalDelay":36715,"mgmtDelay":2894,"nonMgmtDelay":33821,"effLossINR":1963397290,"mgmtLossINR":154761589,"nonMgmtLossINR":1808635701,"actualLM":270704.8,"optLM":340773.7,"prodLoss":70068.9,"util":0.7944,"costPerDelayMin":53477},{"month":"Feb-26","totalDelay":29823,"mgmtDelay":1331,"nonMgmtDelay":28492,"effLossINR":1589911187,"mgmtLossINR":70957710,"nonMgmtLossINR":1518953477,"actualLM":250467.9,"optLM":307290.3,"prodLoss":56822.4,"util":0.8151,"costPerDelayMin":53312},{"month":"Mar-26","totalDelay":35710,"mgmtDelay":924,"nonMgmtDelay":34786,"effLossINR":1888384880,"mgmtLossINR":48862157,"nonMgmtLossINR":1839522723,"actualLM":268104.4,"optLM":335125.8,"prodLoss":67021.4,"util":0.8,"costPerDelayMin":52881}],"eafMonthly":[{"month":"Apr-25","eaf":"EAF-1","totalDelay":6641,"mgmtDelay":449,"nonMgmtDelay":6192,"effLossINR":355751729,"mgmtLossINR":24052481,"nonMgmtLossINR":331699248},{"month":"Apr-25","eaf":"EAF-2","totalDelay":8230,"mgmtDelay":427,"nonMgmtDelay":7803,"effLossINR":440872870,"mgmtLossINR":22873963,"nonMgmtLossINR":417998907},{"month":"Apr-25","eaf":"EAF-3","totalDelay":7217,"mgmtDelay":186,"nonMgmtDelay":7031,"effLossINR":386607473,"mgmtLossINR":9963834,"nonMgmtLossINR":376643639},{"month":"Apr-25","eaf":"EAF-4","totalDelay":7657,"mgmtDelay":329,"nonMgmtDelay":7328,"effLossINR":410177833,"mgmtLossINR":17624201,"nonMgmtLossINR":392553632},{"month":"May-25","eaf":"EAF-1","totalDelay":7911,"mgmtDelay":253,"nonMgmtDelay":7658,"effLossINR":378098334,"mgmtLossINR":12091882,"nonMgmtLossINR":366006452},{"month":"May-25","eaf":"EAF-2","totalDelay":15382,"mgmtDelay":85,"nonMgmtDelay":15297,"effLossINR":735167308,"mgmtLossINR":4062490,"nonMgmtLossINR":731104818},{"month":"May-25","eaf":"EAF-3","totalDelay":12355,"mgmtDelay":88,"nonMgmtDelay":12267,"effLossINR":590494870,"mgmtLossINR":4205872,"nonMgmtLossINR":586288998},{"month":"May-25","eaf":"EAF-4","totalDelay":14498,"mgmtDelay":93,"nonMgmtDelay":14405,"effLossINR":692917412,"mgmtLossINR":4444842,"nonMgmtLossINR":688472570},{"month":"Jun-25","eaf":"EAF-1","totalDelay":8372,"mgmtDelay":359,"nonMgmtDelay":8013,"effLossINR":330668884,"mgmtLossINR":14179423,"nonMgmtLossINR":316489461},{"month":"Jun-25","eaf":"EAF-2","totalDelay":11439,"mgmtDelay":358,"nonMgmtDelay":11081,"effLossINR":451806183,"mgmtLossINR":14139926,"nonMgmtLossINR":437666257},{"month":"Jun-25","eaf":"EAF-3","totalDelay":5751,"mgmtDelay":279,"nonMgmtDelay":5472,"effLossINR":227147247,"mgmtLossINR":11019663,"nonMgmtLossINR":216127584},{"month":"Jun-25","eaf":"EAF-4","totalDelay":6993,"mgmtDelay":315,"nonMgmtDelay":6678,"effLossINR":276202521,"mgmtLossINR":12441555,"nonMgmtLossINR":263760966},{"month":"Jul-25","eaf":"EAF-1","totalDelay":11207,"mgmtDelay":217,"nonMgmtDelay":10990,"effLossINR":578023439,"mgmtLossINR":11192209,"nonMgmtLossINR":566831230},{"month":"Jul-25","eaf":"EAF-2","totalDelay":12186,"mgmtDelay":312,"nonMgmtDelay":11874,"effLossINR":628517322,"mgmtLossINR":16092024,"nonMgmtLossINR":612425298},{"month":"Jul-25","eaf":"EAF-3","totalDelay":13150,"mgmtDelay":355,"nonMgmtDelay":12795,"effLossINR":678237550,"mgmtLossINR":18309835,"nonMgmtLossINR":659927715},{"month":"Jul-25","eaf":"EAF-4","totalDelay":12646,"mgmtDelay":547,"nonMgmtDelay":12099,"effLossINR":652242742,"mgmtLossINR":28212619,"nonMgmtLossINR":624030123},{"month":"Aug-25","eaf":"EAF-1","totalDelay":8886,"mgmtDelay":284,"nonMgmtDelay":8602,"effLossINR":466283964,"mgmtLossINR":14902616,"nonMgmtLossINR":451381348},{"month":"Aug-25","eaf":"EAF-2","totalDelay":9622,"mgmtDelay":377,"nonMgmtDelay":9245,"effLossINR":504904828,"mgmtLossINR":19782698,"nonMgmtLossINR":485122130},{"month":"Aug-25","eaf":"EAF-3","totalDelay":8859,"mgmtDelay":368,"nonMgmtDelay":8491,"effLossINR":464867166,"mgmtLossINR":19310432,"nonMgmtLossINR":445556734},{"month":"Aug-25","eaf":"EAF-4","totalDelay":9696,"mgmtDelay":310,"nonMgmtDelay":9386,"effLossINR":508787904,"mgmtLossINR":16266940,"nonMgmtLossINR":492520964},{"month":"Sep-25","eaf":"EAF-1","totalDelay":8176,"mgmtDelay":284,"nonMgmtDelay":7892,"effLossINR":428136240,"mgmtLossINR":14871660,"nonMgmtLossINR":413264580},{"month":"Sep-25","eaf":"EAF-2","totalDelay":8421,"mgmtDelay":914,"nonMgmtDelay":7507,"effLossINR":440965665,"mgmtLossINR":47861610,"nonMgmtLossINR":393104055},{"month":"Sep-25","eaf":"EAF-3","totalDelay":7589,"mgmtDelay":741,"nonMgmtDelay":6848,"effLossINR":397397985,"mgmtLossINR":38802465,"nonMgmtLossINR":358595520},{"month":"Sep-25","eaf":"EAF-4","totalDelay":7568,"mgmtDelay":513,"nonMgmtDelay":7055,"effLossINR":396298320,"mgmtLossINR":26863245,"nonMgmtLossINR":369435075},{"month":"Oct-25","eaf":"EAF-1","totalDelay":8124,"mgmtDelay":139,"nonMgmtDelay":7985,"effLossINR":399603312,"mgmtLossINR":6837132,"nonMgmtLossINR":392766180},{"month":"Oct-25","eaf":"EAF-2","totalDelay":8186,"mgmtDelay":357,"nonMgmtDelay":7829,"effLossINR":402652968,"mgmtLossINR":17560116,"nonMgmtLossINR":385092852},{"month":"Oct-25","eaf":"EAF-3","totalDelay":6727,"mgmtDelay":314,"nonMgmtDelay":6413,"effLossINR":330887676,"mgmtLossINR":15445032,"nonMgmtLossINR":315442644},{"month":"Oct-25","eaf":"EAF-4","totalDelay":9946,"mgmtDelay":238,"nonMgmtDelay":9708,"effLossINR":489223848,"mgmtLossINR":11706744,"nonMgmtLossINR":477517104},{"month":"Nov-25","eaf":"EAF-1","totalDelay":8200,"mgmtDelay":300,"nonMgmtDelay":7900,"effLossINR":426777200,"mgmtLossINR":15613800,"nonMgmtLossINR":411163400},{"month":"Nov-25","eaf":"EAF-2","totalDelay":9848,"mgmtDelay":225,"nonMgmtDelay":9623,"effLossINR":512549008,"mgmtLossINR":11710350,"nonMgmtLossINR":500838658},{"month":"Nov-25","eaf":"EAF-3","totalDelay":6540,"mgmtDelay":185,"nonMgmtDelay":6355,"effLossINR":340380840,"mgmtLossINR":9628510,"nonMgmtLossINR":330752330},{"month":"Nov-25","eaf":"EAF-4","totalDelay":8115,"mgmtDelay":193,"nonMgmtDelay":7922,"effLossINR":422353290,"mgmtLossINR":10044878,"nonMgmtLossINR":412308412},{"month":"Dec-25","eaf":"EAF-1","totalDelay":8674,"mgmtDelay":365,"nonMgmtDelay":8309,"effLossINR":458672446,"mgmtLossINR":19300835,"nonMgmtLossINR":439371611},{"month":"Dec-25","eaf":"EAF-2","totalDelay":8329,"mgmtDelay":443,"nonMgmtDelay":7886,"effLossINR":440429191,"mgmtLossINR":23425397,"nonMgmtLossINR":417003794},{"month":"Dec-25","eaf":"EAF-3","totalDelay":7713,"mgmtDelay":376,"nonMgmtDelay":7337,"effLossINR":407855727,"mgmtLossINR":19882504,"nonMgmtLossINR":387973223},{"month":"Dec-25","eaf":"EAF-4","totalDelay":8641,"mgmtDelay":364,"nonMgmtDelay":8277,"effLossINR":456927439,"mgmtLossINR":19247956,"nonMgmtLossINR":437679483},{"month":"Jan-26","eaf":"EAF-1","totalDelay":9746,"mgmtDelay":1151,"nonMgmtDelay":8595,"effLossINR":521186842,"mgmtLossINR":61552027,"nonMgmtLossINR":459634815},{"month":"Jan-26","eaf":"EAF-2","totalDelay":9218,"mgmtDelay":590,"nonMgmtDelay":8628,"effLossINR":492950986,"mgmtLossINR":31551430,"nonMgmtLossINR":461399556},{"month":"Jan-26","eaf":"EAF-3","totalDelay":8462,"mgmtDelay":624,"nonMgmtDelay":7838,"effLossINR":452522374,"mgmtLossINR":33369648,"nonMgmtLossINR":419152726},{"month":"Jan-26","eaf":"EAF-4","totalDelay":9289,"mgmtDelay":529,"nonMgmtDelay":8760,"effLossINR":496747853,"mgmtLossINR":28289333,"nonMgmtLossINR":468458520},{"month":"Feb-26","eaf":"EAF-1","totalDelay":7691,"mgmtDelay":444,"nonMgmtDelay":7247,"effLossINR":410022592,"mgmtLossINR":23670528,"nonMgmtLossINR":386352064},{"month":"Feb-26","eaf":"EAF-2","totalDelay":8299,"mgmtDelay":318,"nonMgmtDelay":7981,"effLossINR":442436288,"mgmtLossINR":16953216,"nonMgmtLossINR":425483072},{"month":"Feb-26","eaf":"EAF-3","totalDelay":6983,"mgmtDelay":276,"nonMgmtDelay":6707,"effLossINR":372277696,"mgmtLossINR":14714112,"nonMgmtLossINR":357563584},{"month":"Feb-26","eaf":"EAF-4","totalDelay":6850,"mgmtDelay":293,"nonMgmtDelay":6557,"effLossINR":365187200,"mgmtLossINR":15620416,"nonMgmtLossINR":349566784},{"month":"Mar-26","eaf":"EAF-1","totalDelay":9327,"mgmtDelay":337,"nonMgmtDelay":8990,"effLossINR":493221087,"mgmtLossINR":17820897,"nonMgmtLossINR":475400190},{"month":"Mar-26","eaf":"EAF-2","totalDelay":10677,"mgmtDelay":195,"nonMgmtDelay":10482,"effLossINR":564610437,"mgmtLossINR":10311795,"nonMgmtLossINR":554298642},{"month":"Mar-26","eaf":"EAF-3","totalDelay":8548,"mgmtDelay":197,"nonMgmtDelay":8351,"effLossINR":452026788,"mgmtLossINR":10417557,"nonMgmtLossINR":441609231},{"month":"Mar-26","eaf":"EAF-4","totalDelay":7158,"mgmtDelay":195,"nonMgmtDelay":6963,"effLossINR":378522198,"mgmtLossINR":10311795,"nonMgmtLossINR":368210403}],"agency":[{"month":"Apr-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":113,"freq":8,"inr":6053297},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":413,"freq":23,"inr":22123997},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":111,"freq":4,"inr":5946159},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":1324,"freq":137,"inr":70925356},{"month":"Apr-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":38,"freq":7,"inr":2035622},{"month":"Apr-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":599,"freq":49,"inr":32087831},{"month":"Apr-25","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":115,"freq":6,"inr":6160435},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":479,"freq":17,"inr":25659551},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":514,"freq":73,"inr":27534466},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":194,"freq":27,"inr":10392386},{"month":"Apr-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":1609,"freq":6,"inr":86192521},{"month":"Apr-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1103,"freq":130,"inr":59086607},{"month":"Apr-25","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":23,"freq":2,"inr":1232087},{"month":"Apr-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":212,"freq":11,"inr":11356628},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":543,"freq":16,"inr":29087967},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":57,"freq":5,"inr":3053433},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":2473,"freq":252,"inr":132476137},{"month":"Apr-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":49,"freq":5,"inr":2624881},{"month":"Apr-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":845,"freq":76,"inr":45265805},{"month":"Apr-25","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":31,"freq":2,"inr":1660639},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":629,"freq":22,"inr":33694901},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":517,"freq":80,"inr":27695173},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":254,"freq":16,"inr":13606526},{"month":"Apr-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":1065,"freq":12,"inr":57050985},{"month":"Apr-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":1470,"freq":165,"inr":78746430},{"month":"Apr-25","eaf":"EAF-2","agency":"Refractory","isMgmt":true,"minutes":85,"freq":4,"inr":4553365},{"month":"Apr-25","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":18,"freq":3,"inr":964242},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":1000,"freq":34,"inr":53569000},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":18,"freq":2,"inr":964242},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":1265,"freq":114,"inr":67764785},{"month":"Apr-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":51,"freq":7,"inr":2732019},{"month":"Apr-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":626,"freq":56,"inr":33534194},{"month":"Apr-25","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":84,"freq":3,"inr":4499796},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":1470,"freq":81,"inr":78746430},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":377,"freq":54,"inr":20195513},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":47,"freq":8,"inr":2517743},{"month":"Apr-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":1405,"freq":12,"inr":75264445},{"month":"Apr-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":10,"freq":1,"inr":535690},{"month":"Apr-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":819,"freq":95,"inr":43873011},{"month":"Apr-25","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":27,"freq":2,"inr":1446363},{"month":"Apr-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":72,"freq":5,"inr":3856968},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":671,"freq":36,"inr":35944799},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":53,"freq":4,"inr":2839157},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":1335,"freq":126,"inr":71514615},{"month":"Apr-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":65,"freq":6,"inr":3481985},{"month":"Apr-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":628,"freq":57,"inr":33641332},{"month":"Apr-25","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":146,"freq":5,"inr":7821074},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":1699,"freq":61,"inr":91013731},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":471,"freq":65,"inr":25230999},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":57,"freq":6,"inr":3053433},{"month":"Apr-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":1484,"freq":7,"inr":79496396},{"month":"Apr-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":33,"freq":4,"inr":1767777},{"month":"Apr-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":897,"freq":102,"inr":48051393},{"month":"Apr-25","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":40,"freq":4,"inr":2142760},{"month":"Aug-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":295,"freq":13,"inr":15479830},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":1709,"freq":62,"inr":89678066},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":48,"freq":3,"inr":2518752},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":1129,"freq":25,"inr":59243146},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":524,"freq":43,"inr":27496376},{"month":"Aug-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":118,"freq":8,"inr":6191932},{"month":"Aug-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":972,"freq":82,"inr":51004728},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":819,"freq":18,"inr":42976206},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":721,"freq":89,"inr":37833754},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":170,"freq":30,"inr":8920580},{"month":"Aug-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":1189,"freq":13,"inr":62391586},{"month":"Aug-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1126,"freq":159,"inr":59085724},{"month":"Aug-25","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":66,"freq":2,"inr":3463284},{"month":"Aug-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":214,"freq":8,"inr":11229436},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":2106,"freq":47,"inr":110510244},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":71,"freq":5,"inr":3725654},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":1404,"freq":23,"inr":73673496},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":563,"freq":77,"inr":29542862},{"month":"Aug-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":265,"freq":9,"inr":13905610},{"month":"Aug-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":899,"freq":99,"inr":47174126},{"month":"Aug-25","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":8,"freq":1,"inr":419792},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":1016,"freq":58,"inr":53313584},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":567,"freq":84,"inr":29752758},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":242,"freq":38,"inr":12698708},{"month":"Aug-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":1113,"freq":6,"inr":58403562},{"month":"Aug-25","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":true,"minutes":12,"freq":1,"inr":629688},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":1098,"freq":133,"inr":57616452},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","isMgmt":true,"minutes":44,"freq":3,"inr":2308856},{"month":"Aug-25","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":150,"freq":5,"inr":7871100},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":1551,"freq":45,"inr":81387174},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":80,"freq":3,"inr":4197920},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":1155,"freq":22,"inr":60607470},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":408,"freq":45,"inr":21409392},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":158,"freq":13,"inr":8290892},{"month":"Aug-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":374,"freq":42,"inr":19625276},{"month":"Aug-25","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":49,"freq":2,"inr":2571226},{"month":"Aug-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":500,"freq":85,"inr":26237000},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":491,"freq":62,"inr":25764734},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":168,"freq":18,"inr":8815632},{"month":"Aug-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":1791,"freq":9,"inr":93980934},{"month":"Aug-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":false,"minutes":7,"freq":1,"inr":367318},{"month":"Aug-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":8,"freq":1,"inr":419792},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":1906,"freq":121,"inr":100015444},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":63,"freq":5,"inr":3305862},{"month":"Aug-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":84,"freq":4,"inr":4407816},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":1357,"freq":50,"inr":71207218},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":74,"freq":3,"inr":3883076},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":1329,"freq":21,"inr":69737946},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":613,"freq":59,"inr":32166562},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":147,"freq":15,"inr":7713678},{"month":"Aug-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":381,"freq":42,"inr":19992594},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":849,"freq":41,"inr":44550426},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":554,"freq":71,"inr":29070596},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":133,"freq":21,"inr":6979042},{"month":"Aug-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":1847,"freq":11,"inr":96919478},{"month":"Aug-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":33,"freq":7,"inr":1731642},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":2225,"freq":218,"inr":116754650},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":70,"freq":7,"inr":3673180},{"month":"Dec-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":86,"freq":5,"inr":4547594},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":392,"freq":30,"inr":20728568},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":53,"freq":3,"inr":2802587},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":709,"freq":14,"inr":37491211},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":436,"freq":34,"inr":23055244},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":199,"freq":13,"inr":10522921},{"month":"Dec-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":4199,"freq":206,"inr":222038921},{"month":"Dec-25","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":183,"freq":8,"inr":9676857},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":310,"freq":28,"inr":16392490},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":391,"freq":48,"inr":20675689},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":113,"freq":14,"inr":5975327},{"month":"Dec-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":578,"freq":4,"inr":30564062},{"month":"Dec-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1009,"freq":115,"inr":53354911},{"month":"Dec-25","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":10,"freq":1,"inr":528790},{"month":"Dec-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":118,"freq":5,"inr":6239722},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":558,"freq":30,"inr":29506482},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":74,"freq":5,"inr":3913046},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":583,"freq":19,"inr":30828457},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":526,"freq":44,"inr":27814354},{"month":"Dec-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":36,"freq":6,"inr":1903644},{"month":"Dec-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":3665,"freq":257,"inr":193801535},{"month":"Dec-25","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":295,"freq":11,"inr":15599305},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":590,"freq":39,"inr":31198610},{"month":"Dec-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":423,"freq":58,"inr":22367817},{"month":"Dec-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":74,"freq":11,"inr":3913046},{"month":"Dec-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":616,"freq":6,"inr":32573464},{"month":"Dec-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":771,"freq":94,"inr":40769709},{"month":"Dec-25","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":328,"freq":7,"inr":17344312},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":509,"freq":13,"inr":26915411},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":143,"freq":4,"inr":7561697},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":454,"freq":14,"inr":24007066},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":622,"freq":47,"inr":32890738},{"month":"Dec-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":107,"freq":6,"inr":5658053},{"month":"Dec-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":3249,"freq":207,"inr":171803871},{"month":"Dec-25","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":157,"freq":9,"inr":8302003},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":161,"freq":13,"inr":8513519},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":405,"freq":52,"inr":21415995},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":70,"freq":6,"inr":3701530},{"month":"Dec-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":719,"freq":5,"inr":38020001},{"month":"Dec-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":783,"freq":83,"inr":41404257},{"month":"Dec-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":79,"freq":8,"inr":4177441},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":431,"freq":18,"inr":22790849},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":107,"freq":5,"inr":5658053},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":512,"freq":17,"inr":27074048},{"month":"Dec-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":686,"freq":44,"inr":36274994},{"month":"Dec-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":40,"freq":5,"inr":2115160},{"month":"Dec-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":4004,"freq":229,"inr":211727516},{"month":"Dec-25","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":179,"freq":9,"inr":9465341},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":309,"freq":21,"inr":16339611},{"month":"Dec-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":396,"freq":53,"inr":20940084},{"month":"Dec-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":20,"freq":3,"inr":1057580},{"month":"Dec-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":660,"freq":5,"inr":34900140},{"month":"Dec-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":11,"freq":3,"inr":581669},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":1160,"freq":91,"inr":61339640},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":47,"freq":7,"inr":2485313},{"month":"Feb-26","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":206,"freq":17,"inr":10982272},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":711,"freq":26,"inr":37904832},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":41,"freq":2,"inr":2185792},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":597,"freq":5,"inr":31827264},{"month":"Feb-26","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":536,"freq":46,"inr":28575232},{"month":"Feb-26","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":93,"freq":8,"inr":4958016},{"month":"Feb-26","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":2861,"freq":242,"inr":152525632},{"month":"Feb-26","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":185,"freq":19,"inr":9862720},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":545,"freq":24,"inr":29055040},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":216,"freq":29,"inr":11515392},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":128,"freq":8,"inr":6823936},{"month":"Feb-26","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":695,"freq":6,"inr":37051840},{"month":"Feb-26","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":false,"minutes":14,"freq":2,"inr":746368},{"month":"Feb-26","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":773,"freq":93,"inr":41210176},{"month":"Feb-26","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":85,"freq":4,"inr":4531520},{"month":"Feb-26","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":247,"freq":9,"inr":13168064},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":930,"freq":20,"inr":49580160},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":31,"freq":2,"inr":1652672},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":512,"freq":7,"inr":27295744},{"month":"Feb-26","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":795,"freq":64,"inr":42383040},{"month":"Feb-26","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":43,"freq":7,"inr":2292416},{"month":"Feb-26","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":3031,"freq":264,"inr":161588672},{"month":"Feb-26","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":206,"freq":21,"inr":10982272},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":688,"freq":29,"inr":36678656},{"month":"Feb-26","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":182,"freq":29,"inr":9702784},{"month":"Feb-26","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":81,"freq":5,"inr":4318272},{"month":"Feb-26","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":640,"freq":7,"inr":34119680},{"month":"Feb-26","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":false,"minutes":8,"freq":2,"inr":426496},{"month":"Feb-26","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":905,"freq":96,"inr":48247360},{"month":"Feb-26","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":283,"freq":12,"inr":15087296},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":451,"freq":24,"inr":24043712},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":27,"freq":2,"inr":1439424},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":618,"freq":6,"inr":32946816},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":390,"freq":26,"inr":20791680},{"month":"Feb-26","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":149,"freq":5,"inr":7943488},{"month":"Feb-26","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":2173,"freq":220,"inr":115846976},{"month":"Feb-26","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":92,"freq":11,"inr":4904704},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":651,"freq":29,"inr":34706112},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":424,"freq":54,"inr":22604288},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":132,"freq":16,"inr":7037184},{"month":"Feb-26","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":948,"freq":5,"inr":50539776},{"month":"Feb-26","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":620,"freq":55,"inr":33053440},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":20,"freq":2,"inr":1066240},{"month":"Feb-26","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":120,"freq":8,"inr":6397440},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":302,"freq":17,"inr":16100224},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":42,"freq":3,"inr":2239104},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":536,"freq":7,"inr":28575232},{"month":"Feb-26","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":402,"freq":27,"inr":21431424},{"month":"Feb-26","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":2978,"freq":267,"inr":158763136},{"month":"Feb-26","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":206,"freq":19,"inr":10982272},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":492,"freq":25,"inr":26229504},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":357,"freq":48,"inr":19032384},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":40,"freq":5,"inr":2132480},{"month":"Feb-26","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":665,"freq":4,"inr":35452480},{"month":"Feb-26","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":695,"freq":50,"inr":37051840},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":5,"freq":1,"inr":266560},{"month":"Jan-26","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":229,"freq":20,"inr":12246233},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":928,"freq":31,"inr":49626656},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":59,"freq":4,"inr":3155143},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":44,"freq":4,"inr":2352988},{"month":"Jan-26","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":153,"freq":15,"inr":8181981},{"month":"Jan-26","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":381,"freq":7,"inr":20374737},{"month":"Jan-26","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":4024,"freq":309,"inr":215191448},{"month":"Jan-26","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":858,"freq":35,"inr":45883266},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":762,"freq":27,"inr":40749474},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":171,"freq":23,"inr":9144567},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":164,"freq":9,"inr":8770228},{"month":"Jan-26","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":1104,"freq":8,"inr":59038608},{"month":"Jan-26","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":false,"minutes":16,"freq":2,"inr":855632},{"month":"Jan-26","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":17,"freq":2,"inr":909109},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":787,"freq":91,"inr":42086399},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":49,"freq":4,"inr":2620373},{"month":"Jan-26","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":180,"freq":12,"inr":9625860},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":806,"freq":23,"inr":43102462},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":29,"freq":2,"inr":1550833},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":52,"freq":6,"inr":2780804},{"month":"Jan-26","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":274,"freq":25,"inr":14652698},{"month":"Jan-26","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":65,"freq":12,"inr":3476005},{"month":"Jan-26","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":4380,"freq":325,"inr":234229260},{"month":"Jan-26","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":385,"freq":31,"inr":20588645},{"month":"Jan-26","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":557,"freq":28,"inr":29786689},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":193,"freq":30,"inr":10321061},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":186,"freq":11,"inr":9946722},{"month":"Jan-26","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":1303,"freq":9,"inr":69680531},{"month":"Jan-26","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":false,"minutes":6,"freq":1,"inr":320862},{"month":"Jan-26","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":802,"freq":95,"inr":42888554},{"month":"Jan-26","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":145,"freq":6,"inr":7754165},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":608,"freq":37,"inr":32514016},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":25,"freq":2,"inr":1336925},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":50,"freq":2,"inr":2673850},{"month":"Jan-26","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":250,"freq":20,"inr":13369250},{"month":"Jan-26","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":572,"freq":13,"inr":30588844},{"month":"Jan-26","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":3872,"freq":319,"inr":207062944},{"month":"Jan-26","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":500,"freq":24,"inr":26738500},{"month":"Jan-26","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":76,"freq":9,"inr":4064252},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":214,"freq":32,"inr":11444078},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":57,"freq":6,"inr":3048189},{"month":"Jan-26","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":1502,"freq":10,"inr":80322454},{"month":"Jan-26","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":553,"freq":49,"inr":29572781},{"month":"Jan-26","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":33,"freq":1,"inr":1764741},{"month":"Jan-26","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":91,"freq":10,"inr":4866407},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":899,"freq":30,"inr":48075823},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":103,"freq":9,"inr":5508131},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":96,"freq":5,"inr":5133792},{"month":"Jan-26","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":269,"freq":30,"inr":14385313},{"month":"Jan-26","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":7,"freq":1,"inr":374339},{"month":"Jan-26","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":4312,"freq":361,"inr":230592824},{"month":"Jan-26","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":338,"freq":25,"inr":18075226},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":376,"freq":20,"inr":20107352},{"month":"Jan-26","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":300,"freq":43,"inr":16043100},{"month":"Jan-26","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":78,"freq":9,"inr":4171206},{"month":"Jan-26","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":1700,"freq":9,"inr":90910900},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":712,"freq":52,"inr":38075624},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":8,"freq":1,"inr":427816},{"month":"Jul-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":53,"freq":7,"inr":2733581},{"month":"Jul-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":1260,"freq":50,"inr":64987020},{"month":"Jul-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":28,"freq":2,"inr":1444156},{"month":"Jul-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":608,"freq":63,"inr":31358816},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":170,"freq":20,"inr":8768090},{"month":"Jul-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":5220,"freq":244,"inr":269231940},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":560,"freq":22,"inr":28883120},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":537,"freq":65,"inr":27696849},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":181,"freq":20,"inr":9335437},{"month":"Jul-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":857,"freq":4,"inr":44201489},{"month":"Jul-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":8,"freq":1,"inr":412616},{"month":"Jul-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1725,"freq":193,"inr":88970325},{"month":"Jul-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":140,"freq":4,"inr":7220780},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":1279,"freq":47,"inr":65966983},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":21,"freq":1,"inr":1083117},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":163,"freq":6,"inr":8407051},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":879,"freq":108,"inr":45336183},{"month":"Jul-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":359,"freq":11,"inr":18516143},{"month":"Jul-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":5622,"freq":224,"inr":289965894},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":900,"freq":28,"inr":46419300},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":472,"freq":64,"inr":24344344},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":203,"freq":19,"inr":10470131},{"month":"Jul-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":614,"freq":8,"inr":31668278},{"month":"Jul-25","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":true,"minutes":34,"freq":4,"inr":1753618},{"month":"Jul-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":1436,"freq":147,"inr":74064572},{"month":"Jul-25","eaf":"EAF-2","agency":"Refractory","isMgmt":true,"minutes":54,"freq":4,"inr":2785158},{"month":"Jul-25","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":22,"freq":2,"inr":1134694},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":1599,"freq":37,"inr":82471623},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":95,"freq":3,"inr":4899815},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":401,"freq":2,"inr":20682377},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":425,"freq":40,"inr":21920225},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":186,"freq":18,"inr":9593322},{"month":"Jul-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":6994,"freq":131,"inr":360729538},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":650,"freq":35,"inr":33525050},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":456,"freq":59,"inr":23519112},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":216,"freq":16,"inr":11140632},{"month":"Jul-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":572,"freq":4,"inr":29502044},{"month":"Jul-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":false,"minutes":18,"freq":2,"inr":928386},{"month":"Jul-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":17,"freq":3,"inr":876809},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":1472,"freq":167,"inr":75921344},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":27,"freq":3,"inr":1392579},{"month":"Jul-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":22,"freq":2,"inr":1134694},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":1353,"freq":53,"inr":69783681},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":97,"freq":4,"inr":5002969},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":45,"freq":1,"inr":2320965},{"month":"Jul-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":308,"freq":25,"inr":15885716},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":409,"freq":28,"inr":21094993},{"month":"Jul-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":5481,"freq":159,"inr":282693537},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":838,"freq":56,"inr":43221526},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":1310,"freq":62,"inr":67565870},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":386,"freq":21,"inr":19908722},{"month":"Jul-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":395,"freq":5,"inr":20372915},{"month":"Jul-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":53,"freq":9,"inr":2733581},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":1938,"freq":185,"inr":99956226},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":11,"freq":1,"inr":567347},{"month":"Jun-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":396,"freq":20,"inr":15640812},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":1177,"freq":45,"inr":46487969},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":52,"freq":4,"inr":2053844},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":360,"freq":9,"inr":14218920},{"month":"Jun-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":252,"freq":28,"inr":9953244},{"month":"Jun-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":92,"freq":7,"inr":3633724},{"month":"Jun-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":1976,"freq":135,"inr":78046072},{"month":"Jun-25","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":45,"freq":3,"inr":1777365},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":421,"freq":20,"inr":16628237},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":511,"freq":62,"inr":20182967},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":194,"freq":25,"inr":7662418},{"month":"Jun-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":1486,"freq":19,"inr":58692542},{"month":"Jun-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":23,"freq":4,"inr":908431},{"month":"Jun-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1342,"freq":128,"inr":53004974},{"month":"Jun-25","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":45,"freq":2,"inr":1777365},{"month":"Jun-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":329,"freq":16,"inr":12994513},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":1768,"freq":34,"inr":69830696},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":176,"freq":6,"inr":6951472},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":651,"freq":8,"inr":25712547},{"month":"Jun-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":325,"freq":31,"inr":12836525},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":260,"freq":13,"inr":10269220},{"month":"Jun-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":2206,"freq":115,"inr":87130382},{"month":"Jun-25","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":15,"freq":1,"inr":592455},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":2187,"freq":93,"inr":86379939},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":320,"freq":50,"inr":12639040},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":152,"freq":16,"inr":6003544},{"month":"Jun-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":2057,"freq":16,"inr":81245329},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":978,"freq":115,"inr":38628066},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","isMgmt":true,"minutes":15,"freq":1,"inr":592455},{"month":"Jun-25","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":72,"freq":7,"inr":2843784},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":1403,"freq":47,"inr":55414291},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":151,"freq":9,"inr":5964047},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":559,"freq":9,"inr":22078823},{"month":"Jun-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":252,"freq":25,"inr":9953244},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":136,"freq":13,"inr":5371592},{"month":"Jun-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":774,"freq":83,"inr":30570678},{"month":"Jun-25","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":51,"freq":3,"inr":2014347},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":860,"freq":41,"inr":33967420},{"month":"Jun-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":152,"freq":19,"inr":6003544},{"month":"Jun-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":28,"freq":4,"inr":1105916},{"month":"Jun-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":640,"freq":4,"inr":25278080},{"month":"Jun-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":624,"freq":47,"inr":24646128},{"month":"Jun-25","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":49,"freq":1,"inr":1935353},{"month":"Jun-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":143,"freq":5,"inr":5648071},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":1027,"freq":32,"inr":40563419},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":169,"freq":6,"inr":6674993},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":540,"freq":14,"inr":21328380},{"month":"Jun-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":224,"freq":15,"inr":8847328},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":1081,"freq":13,"inr":42696257},{"month":"Jun-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":846,"freq":55,"inr":33414462},{"month":"Jun-25","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":56,"freq":4,"inr":2211832},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":877,"freq":62,"inr":34638869},{"month":"Jun-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":290,"freq":24,"inr":11454130},{"month":"Jun-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":76,"freq":5,"inr":3001772},{"month":"Jun-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":1175,"freq":7,"inr":46408975},{"month":"Jun-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":14,"freq":2,"inr":552958},{"month":"Jun-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":475,"freq":44,"inr":18761075},{"month":"Mar-26","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":255,"freq":7,"inr":13484655},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":512,"freq":13,"inr":27075072},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":101,"freq":8,"inr":5340981},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":233,"freq":14,"inr":12321273},{"month":"Mar-26","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":335,"freq":23,"inr":17715135},{"month":"Mar-26","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":84,"freq":12,"inr":4442004},{"month":"Mar-26","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":1685,"freq":178,"inr":89104485},{"month":"Mar-26","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":63,"freq":5,"inr":3331503},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":2198,"freq":53,"inr":116232438},{"month":"Mar-26","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":328,"freq":45,"inr":17344968},{"month":"Mar-26","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":154,"freq":17,"inr":8143674},{"month":"Mar-26","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":1496,"freq":11,"inr":79109976},{"month":"Mar-26","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":15,"freq":2,"inr":793215},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1864,"freq":211,"inr":98570184},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":4,"freq":1,"inr":211524},{"month":"Mar-26","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":24,"freq":3,"inr":1269144},{"month":"Mar-26","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":553,"freq":19,"inr":29243193},{"month":"Mar-26","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":46,"freq":2,"inr":2432526},{"month":"Mar-26","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":211,"freq":12,"inr":11157891},{"month":"Mar-26","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":568,"freq":42,"inr":30036408},{"month":"Mar-26","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":61,"freq":6,"inr":3225741},{"month":"Mar-26","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":2247,"freq":255,"inr":118823607},{"month":"Mar-26","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":26,"freq":3,"inr":1374906},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":2449,"freq":111,"inr":129505569},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":532,"freq":63,"inr":28132692},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":115,"freq":11,"inr":6081315},{"month":"Mar-26","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":2466,"freq":10,"inr":130404546},{"month":"Mar-26","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":true,"minutes":8,"freq":1,"inr":423048},{"month":"Mar-26","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":1371,"freq":158,"inr":72499851},{"month":"Mar-26","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":42,"freq":5,"inr":2221002},{"month":"Mar-26","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":294,"freq":16,"inr":15547014},{"month":"Mar-26","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":398,"freq":7,"inr":21046638},{"month":"Mar-26","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":423,"freq":23,"inr":22368663},{"month":"Mar-26","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":221,"freq":16,"inr":11686701},{"month":"Mar-26","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":1749,"freq":177,"inr":92488869},{"month":"Mar-26","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":12,"freq":1,"inr":634572},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":2504,"freq":208,"inr":132414024},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":618,"freq":79,"inr":32680458},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":161,"freq":18,"inr":8513841},{"month":"Mar-26","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":1513,"freq":10,"inr":80008953},{"month":"Mar-26","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":18,"freq":3,"inr":951858},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":589,"freq":51,"inr":31146909},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":126,"freq":5,"inr":6663006},{"month":"Mar-26","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":481,"freq":17,"inr":25435761},{"month":"Mar-26","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":244,"freq":12,"inr":12902964},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":496,"freq":34,"inr":26228976},{"month":"Mar-26","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":109,"freq":4,"inr":5764029},{"month":"Mar-26","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":1980,"freq":210,"inr":104704380},{"month":"Mar-26","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":973,"freq":49,"inr":51453213},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":715,"freq":89,"inr":37809915},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":183,"freq":23,"inr":9677223},{"month":"Mar-26","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":1093,"freq":8,"inr":57798933},{"month":"Mar-26","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":746,"freq":59,"inr":39449226},{"month":"May-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":49,"freq":3,"inr":2341906},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":321,"freq":15,"inr":15341874},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":15,"freq":1,"inr":716910},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":78,"freq":4,"inr":3727932},{"month":"May-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":289,"freq":31,"inr":13812466},{"month":"May-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":141,"freq":13,"inr":6738954},{"month":"May-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":3504,"freq":219,"inr":167470176},{"month":"May-25","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":7,"freq":1,"inr":334558},{"month":"May-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":214,"freq":7,"inr":10227916},{"month":"May-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":406,"freq":57,"inr":19404364},{"month":"May-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":187,"freq":23,"inr":8937478},{"month":"May-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":1899,"freq":15,"inr":90760806},{"month":"May-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":6,"freq":1,"inr":286764},{"month":"May-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":757,"freq":101,"inr":36180058},{"month":"May-25","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":38,"freq":3,"inr":1816172},{"month":"May-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":164,"freq":10,"inr":7838216},{"month":"May-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":266,"freq":10,"inr":12713204},{"month":"May-25","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":191,"freq":9,"inr":9128654},{"month":"May-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":606,"freq":89,"inr":28963164},{"month":"May-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":613,"freq":6,"inr":29297722},{"month":"May-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":8885,"freq":124,"inr":424649690},{"month":"May-25","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":32,"freq":3,"inr":1529408},{"month":"May-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":1221,"freq":26,"inr":58356474},{"month":"May-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":464,"freq":58,"inr":22176416},{"month":"May-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":46,"freq":8,"inr":2198524},{"month":"May-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":2197,"freq":10,"inr":105003418},{"month":"May-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":690,"freq":84,"inr":32977860},{"month":"May-25","eaf":"EAF-2","agency":"Refractory","isMgmt":true,"minutes":7,"freq":1,"inr":334558},{"month":"May-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":358,"freq":16,"inr":17110252},{"month":"May-25","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":77,"freq":3,"inr":3680138},{"month":"May-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":335,"freq":30,"inr":16010990},{"month":"May-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":71,"freq":5,"inr":3393374},{"month":"May-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":2698,"freq":132,"inr":128948212},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":641,"freq":78,"inr":30635954},{"month":"May-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":213,"freq":30,"inr":10180122},{"month":"May-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":41,"freq":4,"inr":1959554},{"month":"May-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":7478,"freq":20,"inr":357403532},{"month":"May-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":396,"freq":48,"inr":18926424},{"month":"May-25","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":47,"freq":5,"inr":2246318},{"month":"May-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":10,"freq":1,"inr":477940},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":441,"freq":19,"inr":21077154},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":221,"freq":4,"inr":10562474},{"month":"May-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":242,"freq":22,"inr":11566148},{"month":"May-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":39,"freq":6,"inr":1863966},{"month":"May-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":2711,"freq":118,"inr":129569534},{"month":"May-25","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":20,"freq":1,"inr":955880},{"month":"May-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":2152,"freq":68,"inr":102852688},{"month":"May-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":442,"freq":36,"inr":21124948},{"month":"May-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":58,"freq":6,"inr":2772052},{"month":"May-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":7629,"freq":21,"inr":364620426},{"month":"May-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":4,"freq":1,"inr":191176},{"month":"May-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":518,"freq":64,"inr":24757292},{"month":"May-25","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":11,"freq":2,"inr":525734},{"month":"Nov-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":119,"freq":11,"inr":6193474},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":596,"freq":23,"inr":31019416},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":99,"freq":6,"inr":5152554},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":92,"freq":4,"inr":4788232},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":734,"freq":100,"inr":38201764},{"month":"Nov-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":57,"freq":7,"inr":2966622},{"month":"Nov-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":1415,"freq":73,"inr":73645090},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":1600,"freq":35,"inr":83273600},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":625,"freq":83,"inr":32528750},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":194,"freq":25,"inr":10096924},{"month":"Nov-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":1405,"freq":7,"inr":73124630},{"month":"Nov-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1257,"freq":186,"inr":65421822},{"month":"Nov-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":670,"freq":8,"inr":34870820},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":888,"freq":32,"inr":46216848},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":73,"freq":7,"inr":3799358},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":166,"freq":7,"inr":8639636},{"month":"Nov-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":1378,"freq":189,"inr":71719388},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":217,"freq":16,"inr":11293982},{"month":"Nov-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":963,"freq":53,"inr":50120298},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":1989,"freq":48,"inr":103519494},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":378,"freq":48,"inr":19673388},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":152,"freq":13,"inr":7910992},{"month":"Nov-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":1547,"freq":8,"inr":80515162},{"month":"Nov-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":1427,"freq":137,"inr":74269642},{"month":"Nov-25","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":207,"freq":9,"inr":10773522},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":686,"freq":35,"inr":35703556},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":15,"freq":1,"inr":780690},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":107,"freq":2,"inr":5568922},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":693,"freq":64,"inr":36067878},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":349,"freq":14,"inr":18164054},{"month":"Nov-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":1106,"freq":78,"inr":57562876},{"month":"Nov-25","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":44,"freq":5,"inr":2290024},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":528,"freq":40,"inr":27480288},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":487,"freq":72,"inr":25346402},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":115,"freq":20,"inr":5985290},{"month":"Nov-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":1079,"freq":7,"inr":56157634},{"month":"Nov-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":11,"freq":2,"inr":572506},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":1113,"freq":97,"inr":57927198},{"month":"Nov-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":161,"freq":7,"inr":8379406},{"month":"Nov-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":772,"freq":40,"inr":40179512},{"month":"Nov-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":133,"freq":3,"inr":6922118},{"month":"Nov-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":743,"freq":72,"inr":38670178},{"month":"Nov-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":248,"freq":9,"inr":12907408},{"month":"Nov-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":1885,"freq":57,"inr":98106710},{"month":"Nov-25","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":6,"freq":1,"inr":312276},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":520,"freq":37,"inr":27063920},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":550,"freq":65,"inr":28625300},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":148,"freq":16,"inr":7702808},{"month":"Nov-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":1836,"freq":11,"inr":95556456},{"month":"Nov-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":8,"freq":1,"inr":416368},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":1074,"freq":76,"inr":55897404},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":31,"freq":3,"inr":1613426},{"month":"Oct-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":80,"freq":6,"inr":3935040},{"month":"Oct-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":558,"freq":23,"inr":27446904},{"month":"Oct-25","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":230,"freq":13,"inr":11313240},{"month":"Oct-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":332,"freq":44,"inr":16330416},{"month":"Oct-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":349,"freq":18,"inr":17166612},{"month":"Oct-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":2361,"freq":151,"inr":116132868},{"month":"Oct-25","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":14,"freq":2,"inr":688632},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":926,"freq":51,"inr":45548088},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":924,"freq":112,"inr":45449712},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":117,"freq":16,"inr":5754996},{"month":"Oct-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":775,"freq":7,"inr":38120700},{"month":"Oct-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":false,"minutes":9,"freq":2,"inr":442692},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1441,"freq":184,"inr":70879908},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":22,"freq":1,"inr":1082136},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":550,"freq":31,"inr":27053400},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":11,"freq":1,"inr":541068},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":180,"freq":6,"inr":8853840},{"month":"Oct-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":576,"freq":95,"inr":28332288},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":171,"freq":18,"inr":8411148},{"month":"Oct-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":2224,"freq":111,"inr":109394112},{"month":"Oct-25","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":59,"freq":5,"inr":2902092},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":1251,"freq":98,"inr":61534188},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":715,"freq":104,"inr":35169420},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":255,"freq":22,"inr":12542940},{"month":"Oct-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":800,"freq":6,"inr":39350400},{"month":"Oct-25","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":true,"minutes":28,"freq":2,"inr":1377264},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":1340,"freq":156,"inr":65911920},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","isMgmt":true,"minutes":4,"freq":1,"inr":196752},{"month":"Oct-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":627,"freq":19,"inr":30840876},{"month":"Oct-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":18,"freq":2,"inr":885384},{"month":"Oct-25","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":232,"freq":8,"inr":11411616},{"month":"Oct-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":267,"freq":32,"inr":13133196},{"month":"Oct-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":136,"freq":14,"inr":6689568},{"month":"Oct-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":1758,"freq":101,"inr":86472504},{"month":"Oct-25","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":71,"freq":5,"inr":3492348},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":759,"freq":60,"inr":37333692},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":true,"minutes":148,"freq":2,"inr":7279824},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":709,"freq":93,"inr":34874292},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":77,"freq":13,"inr":3787476},{"month":"Oct-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":890,"freq":8,"inr":43777320},{"month":"Oct-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":false,"minutes":7,"freq":1,"inr":344316},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":1028,"freq":96,"inr":50565264},{"month":"Oct-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":417,"freq":16,"inr":20511396},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":12,"freq":1,"inr":590256},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":99,"freq":4,"inr":4869612},{"month":"Oct-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":72,"freq":7,"inr":3541536},{"month":"Oct-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":21,"freq":3,"inr":1032948},{"month":"Oct-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":2202,"freq":90,"inr":108311976},{"month":"Oct-25","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":70,"freq":4,"inr":3443160},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":4155,"freq":29,"inr":204376140},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":873,"freq":49,"inr":42941124},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":140,"freq":25,"inr":6886320},{"month":"Oct-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":1061,"freq":7,"inr":52188468},{"month":"Oct-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":16,"freq":2,"inr":787008},{"month":"Oct-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":793,"freq":54,"inr":39006084},{"month":"Sep-25","eaf":"EAF-1","agency":"Billet_Caster","isMgmt":false,"minutes":440,"freq":16,"inr":23040600},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":false,"minutes":1016,"freq":43,"inr":53202840},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","isMgmt":true,"minutes":16,"freq":1,"inr":837840},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Mill","isMgmt":false,"minutes":500,"freq":14,"inr":26182500},{"month":"Sep-25","eaf":"EAF-1","agency":"Crane","isMgmt":false,"minutes":129,"freq":12,"inr":6755085},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","isMgmt":false,"minutes":121,"freq":14,"inr":6336165},{"month":"Sep-25","eaf":"EAF-1","agency":"External","isMgmt":false,"minutes":798,"freq":92,"inr":41787270},{"month":"Sep-25","eaf":"EAF-1","agency":"External","isMgmt":true,"minutes":34,"freq":3,"inr":1780410},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","isMgmt":false,"minutes":1023,"freq":46,"inr":53569395},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","isMgmt":false,"minutes":781,"freq":98,"inr":40897065},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","isMgmt":true,"minutes":160,"freq":30,"inr":8378400},{"month":"Sep-25","eaf":"EAF-1","agency":"Planned_Shutdown","isMgmt":false,"minutes":1866,"freq":17,"inr":97713090},{"month":"Sep-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":false,"minutes":27,"freq":4,"inr":1413855},{"month":"Sep-25","eaf":"EAF-1","agency":"Quality_Lab","isMgmt":true,"minutes":26,"freq":4,"inr":1361490},{"month":"Sep-25","eaf":"EAF-1","agency":"Refractory","isMgmt":false,"minutes":1191,"freq":158,"inr":62366715},{"month":"Sep-25","eaf":"EAF-1","agency":"Refractory","isMgmt":true,"minutes":48,"freq":3,"inr":2513520},{"month":"Sep-25","eaf":"EAF-2","agency":"Billet_Caster","isMgmt":false,"minutes":439,"freq":22,"inr":22988235},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":false,"minutes":1373,"freq":50,"inr":71897145},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","isMgmt":true,"minutes":470,"freq":19,"inr":24611550},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Mill","isMgmt":false,"minutes":509,"freq":15,"inr":26653785},{"month":"Sep-25","eaf":"EAF-2","agency":"Crane","isMgmt":false,"minutes":346,"freq":37,"inr":18118290},{"month":"Sep-25","eaf":"EAF-2","agency":"Electrical","isMgmt":false,"minutes":101,"freq":10,"inr":5288865},{"month":"Sep-25","eaf":"EAF-2","agency":"External","isMgmt":false,"minutes":474,"freq":61,"inr":24821010},{"month":"Sep-25","eaf":"EAF-2","agency":"External","isMgmt":true,"minutes":125,"freq":10,"inr":6545625},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","isMgmt":false,"minutes":878,"freq":86,"inr":45976470},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","isMgmt":false,"minutes":628,"freq":89,"inr":32885220},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","isMgmt":true,"minutes":233,"freq":38,"inr":12201045},{"month":"Sep-25","eaf":"EAF-2","agency":"Planned_Shutdown","isMgmt":false,"minutes":1626,"freq":19,"inr":85145490},{"month":"Sep-25","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":false,"minutes":38,"freq":4,"inr":1989870},{"month":"Sep-25","eaf":"EAF-2","agency":"Quality_Lab","isMgmt":true,"minutes":60,"freq":7,"inr":3141900},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","isMgmt":false,"minutes":1095,"freq":134,"inr":57339675},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","isMgmt":true,"minutes":26,"freq":2,"inr":1361490},{"month":"Sep-25","eaf":"EAF-3","agency":"Billet_Caster","isMgmt":false,"minutes":196,"freq":15,"inr":10263540},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":false,"minutes":1140,"freq":46,"inr":59696100},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","isMgmt":true,"minutes":170,"freq":10,"inr":8902050},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Mill","isMgmt":false,"minutes":363,"freq":8,"inr":19008495},{"month":"Sep-25","eaf":"EAF-3","agency":"Crane","isMgmt":false,"minutes":424,"freq":40,"inr":22202760},{"month":"Sep-25","eaf":"EAF-3","agency":"Electrical","isMgmt":false,"minutes":42,"freq":5,"inr":2199330},{"month":"Sep-25","eaf":"EAF-3","agency":"External","isMgmt":false,"minutes":530,"freq":56,"inr":27753450},{"month":"Sep-25","eaf":"EAF-3","agency":"External","isMgmt":true,"minutes":418,"freq":5,"inr":21888570},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","isMgmt":false,"minutes":360,"freq":44,"inr":18851400},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","isMgmt":false,"minutes":623,"freq":91,"inr":32623395},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","isMgmt":true,"minutes":119,"freq":22,"inr":6231435},{"month":"Sep-25","eaf":"EAF-3","agency":"Planned_Shutdown","isMgmt":false,"minutes":2061,"freq":12,"inr":107924265},{"month":"Sep-25","eaf":"EAF-3","agency":"Quality_Lab","isMgmt":true,"minutes":22,"freq":3,"inr":1152030},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","isMgmt":false,"minutes":1109,"freq":109,"inr":58072785},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","isMgmt":true,"minutes":12,"freq":1,"inr":628380},{"month":"Sep-25","eaf":"EAF-4","agency":"Billet_Caster","isMgmt":false,"minutes":308,"freq":16,"inr":16128420},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":false,"minutes":1136,"freq":44,"inr":59486640},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","isMgmt":true,"minutes":237,"freq":19,"inr":12410505},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Mill","isMgmt":false,"minutes":432,"freq":12,"inr":22621680},{"month":"Sep-25","eaf":"EAF-4","agency":"Crane","isMgmt":false,"minutes":345,"freq":43,"inr":18065925},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","isMgmt":false,"minutes":148,"freq":10,"inr":7750020},{"month":"Sep-25","eaf":"EAF-4","agency":"External","isMgmt":false,"minutes":507,"freq":61,"inr":26549055},{"month":"Sep-25","eaf":"EAF-4","agency":"External","isMgmt":true,"minutes":94,"freq":7,"inr":4922310},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","isMgmt":false,"minutes":783,"freq":80,"inr":41001795},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","isMgmt":false,"minutes":447,"freq":68,"inr":23407155},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","isMgmt":true,"minutes":126,"freq":23,"inr":6597990},{"month":"Sep-25","eaf":"EAF-4","agency":"Planned_Shutdown","isMgmt":false,"minutes":1728,"freq":15,"inr":90486720},{"month":"Sep-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":false,"minutes":7,"freq":1,"inr":366555},{"month":"Sep-25","eaf":"EAF-4","agency":"Quality_Lab","isMgmt":true,"minutes":46,"freq":7,"inr":2408790},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","isMgmt":false,"minutes":1214,"freq":109,"inr":63571110},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","isMgmt":true,"minutes":10,"freq":1,"inr":523650}],"codes":[{"month":"Apr-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":113,"freq":8,"inr":6053297},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":236,"freq":12,"inr":12642284},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":57,"freq":2,"inr":3053433},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":21,"freq":2,"inr":1124949},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":20,"freq":2,"inr":1071380},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":90,"freq":6,"inr":4821210},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":91,"freq":2,"inr":4874779},{"month":"Apr-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Segment2&3_change","isMgmt":false,"minutes":9,"freq":1,"inr":482121},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Billet_DSL","isMgmt":false,"minutes":29,"freq":1,"inr":1553501},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":186,"freq":26,"inr":9963834},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":22,"freq":3,"inr":1178518},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":394,"freq":50,"inr":21106186},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":211,"freq":25,"inr":11303059},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":105,"freq":9,"inr":5624745},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":87,"freq":9,"inr":4660503},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":19,"freq":1,"inr":1017811},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":44,"freq":3,"inr":2357036},{"month":"Apr-25","eaf":"EAF-1","agency":"Crane","code":"Hotmetal_DSL","isMgmt":false,"minutes":227,"freq":10,"inr":12160163},{"month":"Apr-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Electrode_1/2/3","isMgmt":false,"minutes":5,"freq":1,"inr":267845},{"month":"Apr-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":20,"freq":3,"inr":1071380},{"month":"Apr-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Mast/Arm-1/2/3","isMgmt":false,"minutes":5,"freq":1,"inr":267845},{"month":"Apr-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-RTD","isMgmt":false,"minutes":4,"freq":1,"inr":214276},{"month":"Apr-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Trafo","isMgmt":false,"minutes":4,"freq":1,"inr":214276},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":17,"freq":2,"inr":910673},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":10,"freq":2,"inr":535690},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":319,"freq":15,"inr":17088511},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":10,"freq":1,"inr":535690},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"DRI-quality_poor","isMgmt":false,"minutes":7,"freq":1,"inr":374983},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":23,"freq":1,"inr":1232087},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":143,"freq":19,"inr":7660367},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":7,"freq":1,"inr":374983},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":5,"freq":1,"inr":267845},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"PPC-Billet_Heat_Not_Planned","isMgmt":true,"minutes":22,"freq":1,"inr":1178518},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":83,"freq":4,"inr":4446227},{"month":"Apr-25","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":62,"freq":6,"inr":3321278},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":7,"freq":1,"inr":374983},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":11,"freq":1,"inr":589259},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":30,"freq":1,"inr":1607070},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":10,"freq":1,"inr":535690},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":22,"freq":2,"inr":1178518},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":21,"freq":3,"inr":1124949},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":30,"freq":1,"inr":1607070},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":62,"freq":1,"inr":3321278},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":10,"freq":1,"inr":535690},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":21,"freq":1,"inr":1124949},{"month":"Apr-25","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":255,"freq":4,"inr":13660095},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","code":"Chute_Jam","isMgmt":false,"minutes":22,"freq":1,"inr":1178518},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":31,"freq":5,"inr":1660639},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":400,"freq":57,"inr":21427600},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":70,"freq":13,"inr":3749830},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":71,"freq":6,"inr":3803399},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":16,"freq":1,"inr":857104},{"month":"Apr-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":92,"freq":16,"inr":4928348},{"month":"Apr-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":959,"freq":2,"inr":51372671},{"month":"Apr-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":554,"freq":2,"inr":29677226},{"month":"Apr-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":96,"freq":2,"inr":5142624},{"month":"Apr-25","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":217,"freq":14,"inr":11624473},{"month":"Apr-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":168,"freq":11,"inr":8999592},{"month":"Apr-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":357,"freq":78,"inr":19124133},{"month":"Apr-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":361,"freq":27,"inr":19338409},{"month":"Apr-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":23,"freq":2,"inr":1232087},{"month":"Apr-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":212,"freq":11,"inr":11356628},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":287,"freq":9,"inr":15374303},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":117,"freq":3,"inr":6267573},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":20,"freq":1,"inr":1071380},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":7,"freq":1,"inr":374983},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":35,"freq":2,"inr":1874915},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":84,"freq":1,"inr":4499796},{"month":"Apr-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":50,"freq":4,"inr":2678450},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":20,"freq":3,"inr":1071380},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":767,"freq":90,"inr":41087423},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":11,"freq":1,"inr":589259},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":504,"freq":66,"inr":26998776},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":599,"freq":56,"inr":32087831},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":19,"freq":3,"inr":1017811},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":17,"freq":2,"inr":910673},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":4,"freq":1,"inr":214276},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":73,"freq":6,"inr":3910537},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":157,"freq":17,"inr":8410333},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":71,"freq":3,"inr":3803399},{"month":"Apr-25","eaf":"EAF-2","agency":"Crane","code":"Hotmetal_DSL","isMgmt":false,"minutes":231,"freq":4,"inr":12374439},{"month":"Apr-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-C.KT","isMgmt":false,"minutes":9,"freq":1,"inr":482121},{"month":"Apr-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":2,"freq":1,"inr":107138},{"month":"Apr-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-RTD","isMgmt":false,"minutes":5,"freq":1,"inr":267845},{"month":"Apr-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Trafo","isMgmt":false,"minutes":29,"freq":1,"inr":1553501},{"month":"Apr-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":4,"freq":1,"inr":214276},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":65,"freq":7,"inr":3481985},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":33,"freq":4,"inr":1767777},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":510,"freq":39,"inr":27320190},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":60,"freq":2,"inr":3214140},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":60,"freq":7,"inr":3214140},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":21,"freq":4,"inr":1124949},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":21,"freq":5,"inr":1124949},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":20,"freq":1,"inr":1071380},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":11,"freq":1,"inr":589259},{"month":"Apr-25","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":75,"freq":8,"inr":4017675},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":275,"freq":3,"inr":14731475},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":52,"freq":4,"inr":2785588},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":26,"freq":2,"inr":1392794},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":31,"freq":3,"inr":1660639},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":13,"freq":1,"inr":696397},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":36,"freq":2,"inr":1928484},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":9,"freq":1,"inr":482121},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":73,"freq":2,"inr":3910537},{"month":"Apr-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":114,"freq":4,"inr":6106866},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":17,"freq":2,"inr":910673},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":181,"freq":8,"inr":9695989},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":45,"freq":8,"inr":2410605},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":18,"freq":4,"inr":964242},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":299,"freq":45,"inr":16017131},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":88,"freq":15,"inr":4714072},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":56,"freq":6,"inr":2999864},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":25,"freq":2,"inr":1339225},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":31,"freq":4,"inr":1660639},{"month":"Apr-25","eaf":"EAF-2","agency":"Operations","code":"Tapping_TrackJam","isMgmt":false,"minutes":5,"freq":1,"inr":267845},{"month":"Apr-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":673,"freq":6,"inr":36051937},{"month":"Apr-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":351,"freq":5,"inr":18802719},{"month":"Apr-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":41,"freq":1,"inr":2196329},{"month":"Apr-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":44,"freq":5,"inr":2357036},{"month":"Apr-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":170,"freq":10,"inr":9106730},{"month":"Apr-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":328,"freq":14,"inr":17570632},{"month":"Apr-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":654,"freq":116,"inr":35034126},{"month":"Apr-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":274,"freq":20,"inr":14677906},{"month":"Apr-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":85,"freq":4,"inr":4553365},{"month":"Apr-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":10,"freq":2,"inr":535690},{"month":"Apr-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":8,"freq":1,"inr":428552},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":467,"freq":13,"inr":25016723},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":159,"freq":8,"inr":8517471},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":100,"freq":1,"inr":5356900},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":11,"freq":1,"inr":589259},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":101,"freq":7,"inr":5410469},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":72,"freq":4,"inr":3856968},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":7,"freq":1,"inr":374983},{"month":"Apr-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Segment2&3_change","isMgmt":false,"minutes":101,"freq":1,"inr":5410469},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":155,"freq":26,"inr":8303195},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":27,"freq":3,"inr":1446363},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":89,"freq":7,"inr":4767641},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":261,"freq":42,"inr":13981509},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":39,"freq":6,"inr":2089191},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":80,"freq":2,"inr":4285520},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":233,"freq":14,"inr":12481577},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":276,"freq":11,"inr":14785044},{"month":"Apr-25","eaf":"EAF-3","agency":"Crane","code":"Hotmetal_DSL","isMgmt":false,"minutes":105,"freq":3,"inr":5624745},{"month":"Apr-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":6,"freq":2,"inr":321414},{"month":"Apr-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":30,"freq":3,"inr":1607070},{"month":"Apr-25","eaf":"EAF-3","agency":"Electrical","code":"FTP,IDFAN-1/2/3","isMgmt":false,"minutes":12,"freq":1,"inr":642828},{"month":"Apr-25","eaf":"EAF-3","agency":"Electrical","code":"Ladle_Centering_Problem","isMgmt":false,"minutes":3,"freq":1,"inr":160707},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":11,"freq":1,"inr":589259},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":34,"freq":3,"inr":1821346},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":80,"freq":4,"inr":4285520},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":353,"freq":39,"inr":18909857},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":51,"freq":1,"inr":2732019},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":94,"freq":2,"inr":5035486},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":24,"freq":1,"inr":1285656},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":15,"freq":4,"inr":803535},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":33,"freq":2,"inr":1767777},{"month":"Apr-25","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":15,"freq":2,"inr":803535},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":205,"freq":2,"inr":10981645},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":82,"freq":6,"inr":4392658},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":28,"freq":2,"inr":1499932},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":13,"freq":1,"inr":696397},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":262,"freq":51,"inr":14035078},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":41,"freq":2,"inr":2196329},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":51,"freq":3,"inr":2732019},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":27,"freq":4,"inr":1446363},{"month":"Apr-25","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":761,"freq":10,"inr":40766009},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":7,"freq":1,"inr":374983},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":28,"freq":5,"inr":1499932},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"EBT_FlapperClosing","isMgmt":false,"minutes":8,"freq":1,"inr":428552},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":17,"freq":2,"inr":910673},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":4,"freq":1,"inr":214276},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Breakage","isMgmt":false,"minutes":35,"freq":2,"inr":1874915},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":266,"freq":39,"inr":14249354},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":36,"freq":8,"inr":1928484},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":12,"freq":2,"inr":642828},{"month":"Apr-25","eaf":"EAF-3","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":11,"freq":1,"inr":589259},{"month":"Apr-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":220,"freq":2,"inr":11785180},{"month":"Apr-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":661,"freq":5,"inr":35409109},{"month":"Apr-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":454,"freq":2,"inr":24320326},{"month":"Apr-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":70,"freq":3,"inr":3749830},{"month":"Apr-25","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":10,"freq":1,"inr":535690},{"month":"Apr-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":18,"freq":4,"inr":964242},{"month":"Apr-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":221,"freq":12,"inr":11838749},{"month":"Apr-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":109,"freq":7,"inr":5839021},{"month":"Apr-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":267,"freq":58,"inr":14302923},{"month":"Apr-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":204,"freq":14,"inr":10928076},{"month":"Apr-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":27,"freq":2,"inr":1446363},{"month":"Apr-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":25,"freq":1,"inr":1339225},{"month":"Apr-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":47,"freq":4,"inr":2517743},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":394,"freq":16,"inr":21106186},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":87,"freq":9,"inr":4660503},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":10,"freq":1,"inr":535690},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":10,"freq":1,"inr":535690},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":93,"freq":4,"inr":4981917},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":53,"freq":3,"inr":2839157},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":43,"freq":3,"inr":2303467},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Segment2&3_change","isMgmt":false,"minutes":34,"freq":3,"inr":1821346},{"month":"Apr-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":367,"freq":28,"inr":19659823},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":115,"freq":8,"inr":6160435},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":44,"freq":6,"inr":2357036},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":29,"freq":3,"inr":1553501},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":336,"freq":45,"inr":17999184},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":42,"freq":9,"inr":2249898},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":15,"freq":1,"inr":803535},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":224,"freq":19,"inr":11999456},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":9,"freq":1,"inr":482121},{"month":"Apr-25","eaf":"EAF-4","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":154,"freq":6,"inr":8249626},{"month":"Apr-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-C.KT","isMgmt":false,"minutes":5,"freq":1,"inr":267845},{"month":"Apr-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":15,"freq":2,"inr":803535},{"month":"Apr-25","eaf":"EAF-4","agency":"Electrical","code":"Ladle_Centering_Problem","isMgmt":false,"minutes":45,"freq":3,"inr":2410605},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":19,"freq":1,"inr":1017811},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":86,"freq":6,"inr":4606934},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":314,"freq":33,"inr":16820666},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":60,"freq":2,"inr":3214140},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":77,"freq":6,"inr":4124813},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":89,"freq":5,"inr":4767641},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":13,"freq":2,"inr":696397},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":86,"freq":3,"inr":4606934},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":19,"freq":2,"inr":1017811},{"month":"Apr-25","eaf":"EAF-4","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":5,"freq":1,"inr":267845},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":48,"freq":4,"inr":2571312},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Duct_line_leakage","isMgmt":false,"minutes":233,"freq":1,"inr":12481577},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":18,"freq":2,"inr":964242},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":117,"freq":19,"inr":6267573},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":268,"freq":8,"inr":14356492},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":12,"freq":1,"inr":642828},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":288,"freq":4,"inr":15427872},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":106,"freq":8,"inr":5678314},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":164,"freq":7,"inr":8785316},{"month":"Apr-25","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":445,"freq":7,"inr":23838205},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":9,"freq":1,"inr":482121},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":7,"freq":1,"inr":374983},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":14,"freq":3,"inr":749966},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":266,"freq":42,"inr":14249354},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":84,"freq":14,"inr":4499796},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"Furnace_Inspection","isMgmt":false,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":35,"freq":3,"inr":1874915},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":83,"freq":4,"inr":4446227},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":18,"freq":1,"inr":964242},{"month":"Apr-25","eaf":"EAF-4","agency":"Operations","code":"Slagdoor_Cleaning","isMgmt":true,"minutes":6,"freq":1,"inr":321414},{"month":"Apr-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":91,"freq":1,"inr":4874779},{"month":"Apr-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1064,"freq":4,"inr":56997416},{"month":"Apr-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":274,"freq":1,"inr":14677906},{"month":"Apr-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":55,"freq":1,"inr":2946295},{"month":"Apr-25","eaf":"EAF-4","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":25,"freq":3,"inr":1339225},{"month":"Apr-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":8,"freq":1,"inr":428552},{"month":"Apr-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":24,"freq":2,"inr":1285656},{"month":"Apr-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":155,"freq":9,"inr":8303195},{"month":"Apr-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":208,"freq":13,"inr":11142352},{"month":"Apr-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":287,"freq":64,"inr":15374303},{"month":"Apr-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":223,"freq":14,"inr":11945887},{"month":"Apr-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":40,"freq":4,"inr":2142760},{"month":"Aug-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":70,"freq":3,"inr":3673180},{"month":"Aug-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":225,"freq":10,"inr":11806650},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":1021,"freq":30,"inr":53575954},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":174,"freq":9,"inr":9130476},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":314,"freq":11,"inr":16476836},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":200,"freq":12,"inr":10494800},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":48,"freq":3,"inr":2518752},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":375,"freq":14,"inr":19677750},{"month":"Aug-25","eaf":"EAF-1","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":754,"freq":11,"inr":39565396},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":23,"freq":2,"inr":1206902},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":28,"freq":4,"inr":1469272},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":34,"freq":3,"inr":1784116},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":135,"freq":13,"inr":7083990},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":77,"freq":10,"inr":4040498},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":67,"freq":2,"inr":3515758},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":99,"freq":4,"inr":5194926},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":17,"freq":2,"inr":892058},{"month":"Aug-25","eaf":"EAF-1","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":44,"freq":3,"inr":2308856},{"month":"Aug-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-1/2_Oxy_KT","isMgmt":false,"minutes":12,"freq":1,"inr":629688},{"month":"Aug-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":67,"freq":2,"inr":3515758},{"month":"Aug-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":19,"freq":2,"inr":997006},{"month":"Aug-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":5,"freq":1,"inr":262370},{"month":"Aug-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-WCC","isMgmt":false,"minutes":5,"freq":1,"inr":262370},{"month":"Aug-25","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":20,"freq":2,"inr":1049480},{"month":"Aug-25","eaf":"EAF-1","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":329,"freq":24,"inr":17263946},{"month":"Aug-25","eaf":"EAF-1","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":8,"freq":1,"inr":419792},{"month":"Aug-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":218,"freq":14,"inr":11439332},{"month":"Aug-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":15,"freq":1,"inr":787110},{"month":"Aug-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":253,"freq":32,"inr":13275922},{"month":"Aug-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":34,"freq":1,"inr":1784116},{"month":"Aug-25","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":95,"freq":7,"inr":4985030},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":413,"freq":3,"inr":21671762},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":23,"freq":2,"inr":1206902},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":10,"freq":2,"inr":524740},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":3,"freq":1,"inr":157422},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":97,"freq":2,"inr":5089978},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":98,"freq":3,"inr":5142452},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":156,"freq":2,"inr":8185944},{"month":"Aug-25","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":9,"freq":2,"inr":472266},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":61,"freq":10,"inr":3200914},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":32,"freq":2,"inr":1679168},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":9,"freq":1,"inr":472266},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":585,"freq":69,"inr":30697290},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":91,"freq":16,"inr":4775134},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"Furnace_Inspection","isMgmt":false,"minutes":4,"freq":1,"inr":209896},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":17,"freq":4,"inr":892058},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":14,"freq":2,"inr":734636},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":57,"freq":7,"inr":2991018},{"month":"Aug-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":21,"freq":7,"inr":1101954},{"month":"Aug-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":305,"freq":7,"inr":16004570},{"month":"Aug-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":819,"freq":4,"inr":42976206},{"month":"Aug-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":65,"freq":2,"inr":3410810},{"month":"Aug-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":92,"freq":6,"inr":4827608},{"month":"Aug-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":58,"freq":4,"inr":3043492},{"month":"Aug-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":613,"freq":119,"inr":32166562},{"month":"Aug-25","eaf":"EAF-1","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":6,"freq":1,"inr":314844},{"month":"Aug-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":357,"freq":29,"inr":18733218},{"month":"Aug-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":66,"freq":2,"inr":3463284},{"month":"Aug-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":6,"freq":1,"inr":314844},{"month":"Aug-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":208,"freq":7,"inr":10914592},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":936,"freq":21,"inr":49115664},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":555,"freq":6,"inr":29123070},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":71,"freq":5,"inr":3725654},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":497,"freq":12,"inr":26079578},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":118,"freq":8,"inr":6191932},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":436,"freq":14,"inr":22878664},{"month":"Aug-25","eaf":"EAF-2","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":968,"freq":9,"inr":50794832},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":33,"freq":4,"inr":1731642},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":26,"freq":4,"inr":1364324},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":124,"freq":15,"inr":6506776},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":279,"freq":44,"inr":14640246},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":5,"freq":1,"inr":262370},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":18,"freq":2,"inr":944532},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":32,"freq":1,"inr":1679168},{"month":"Aug-25","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":46,"freq":6,"inr":2413804},{"month":"Aug-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":4,"freq":1,"inr":209896},{"month":"Aug-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-HMT","isMgmt":false,"minutes":4,"freq":1,"inr":209896},{"month":"Aug-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":29,"freq":4,"inr":1521746},{"month":"Aug-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-TDR","isMgmt":false,"minutes":3,"freq":1,"inr":157422},{"month":"Aug-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":3,"freq":1,"inr":157422},{"month":"Aug-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-WCC","isMgmt":false,"minutes":222,"freq":1,"inr":11649228},{"month":"Aug-25","eaf":"EAF-2","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":35,"freq":6,"inr":1836590},{"month":"Aug-25","eaf":"EAF-2","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":31,"freq":5,"inr":1626694},{"month":"Aug-25","eaf":"EAF-2","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":179,"freq":12,"inr":9392846},{"month":"Aug-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":333,"freq":34,"inr":17473842},{"month":"Aug-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":8,"freq":1,"inr":419792},{"month":"Aug-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":194,"freq":27,"inr":10179956},{"month":"Aug-25","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":27,"freq":5,"inr":1416798},{"month":"Aug-25","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":100,"freq":10,"inr":5247400},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":198,"freq":3,"inr":10389852},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":12,"freq":1,"inr":629688},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":18,"freq":3,"inr":944532},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":15,"freq":2,"inr":787110},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":8,"freq":1,"inr":419792},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":18,"freq":5,"inr":944532},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":9,"freq":1,"inr":472266},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":23,"freq":2,"inr":1206902},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":45,"freq":8,"inr":2361330},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":47,"freq":3,"inr":2466278},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":4,"freq":1,"inr":209896},{"month":"Aug-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":619,"freq":28,"inr":32481406},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"EBT_HousingJam","isMgmt":false,"minutes":4,"freq":1,"inr":209896},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":12,"freq":2,"inr":629688},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":53,"freq":8,"inr":2781122},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":378,"freq":55,"inr":19835172},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":98,"freq":15,"inr":5142452},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":83,"freq":17,"inr":4355342},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":5,"freq":1,"inr":262370},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":82,"freq":8,"inr":4302868},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":22,"freq":3,"inr":1154428},{"month":"Aug-25","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":62,"freq":11,"inr":3253388},{"month":"Aug-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":872,"freq":4,"inr":45757328},{"month":"Aug-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":241,"freq":2,"inr":12646234},{"month":"Aug-25","eaf":"EAF-2","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":12,"freq":1,"inr":629688},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":73,"freq":8,"inr":3830602},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":82,"freq":5,"inr":4302868},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":265,"freq":17,"inr":13905610},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":388,"freq":77,"inr":20359912},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":9,"freq":3,"inr":472266},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":281,"freq":23,"inr":14745194},{"month":"Aug-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":44,"freq":3,"inr":2308856},{"month":"Aug-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":150,"freq":5,"inr":7871100},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":819,"freq":17,"inr":42976206},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":138,"freq":6,"inr":7241412},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":36,"freq":2,"inr":1889064},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":368,"freq":15,"inr":19310432},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":226,"freq":7,"inr":11859124},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":44,"freq":1,"inr":2308856},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":334,"freq":12,"inr":17526316},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Mill","code":"HYDRAULIC_LEAKAGE_IN_MILL","isMgmt":false,"minutes":17,"freq":1,"inr":892058},{"month":"Aug-25","eaf":"EAF-3","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":804,"freq":9,"inr":42189096},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":5,"freq":1,"inr":262370},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":54,"freq":6,"inr":2833596},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":16,"freq":3,"inr":839584},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":7,"freq":1,"inr":367318},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":127,"freq":18,"inr":6664198},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":27,"freq":5,"inr":1416798},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":40,"freq":2,"inr":2098960},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":82,"freq":6,"inr":4302868},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":29,"freq":1,"inr":1521746},{"month":"Aug-25","eaf":"EAF-3","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":21,"freq":2,"inr":1101954},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-HMT","isMgmt":false,"minutes":47,"freq":2,"inr":2466278},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":25,"freq":3,"inr":1311850},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":29,"freq":3,"inr":1521746},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":6,"freq":1,"inr":314844},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Tilting","isMgmt":false,"minutes":6,"freq":1,"inr":314844},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","code":"LRF-Breakdown","isMgmt":false,"minutes":22,"freq":1,"inr":1154428},{"month":"Aug-25","eaf":"EAF-3","agency":"Electrical","code":"Torpedo-1/2","isMgmt":false,"minutes":13,"freq":1,"inr":682162},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":7,"freq":1,"inr":367318},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":15,"freq":1,"inr":787110},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":117,"freq":8,"inr":6139458},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":71,"freq":8,"inr":3725654},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":57,"freq":7,"inr":2991018},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":21,"freq":4,"inr":1101954},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"PPC-Billet_Heat_Not_Planned","isMgmt":true,"minutes":49,"freq":2,"inr":2571226},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":82,"freq":12,"inr":4302868},{"month":"Aug-25","eaf":"EAF-3","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":4,"freq":1,"inr":209896},{"month":"Aug-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":19,"freq":1,"inr":997006},{"month":"Aug-25","eaf":"EAF-3","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":33,"freq":4,"inr":1731642},{"month":"Aug-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":310,"freq":59,"inr":16266940},{"month":"Aug-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":25,"freq":4,"inr":1311850},{"month":"Aug-25","eaf":"EAF-3","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":81,"freq":12,"inr":4250394},{"month":"Aug-25","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":22,"freq":4,"inr":1154428},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":4,"freq":1,"inr":209896},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":82,"freq":9,"inr":4302868},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":12,"freq":2,"inr":629688},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":394,"freq":54,"inr":20674756},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":21,"freq":4,"inr":1101954},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":7,"freq":2,"inr":367318},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":75,"freq":6,"inr":3935550},{"month":"Aug-25","eaf":"EAF-3","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":64,"freq":2,"inr":3358336},{"month":"Aug-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1029,"freq":5,"inr":53995746},{"month":"Aug-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":700,"freq":2,"inr":36731800},{"month":"Aug-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":62,"freq":2,"inr":3253388},{"month":"Aug-25","eaf":"EAF-3","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":8,"freq":1,"inr":419792},{"month":"Aug-25","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample missing","isMgmt":false,"minutes":7,"freq":1,"inr":367318},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":127,"freq":3,"inr":6664198},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":90,"freq":4,"inr":4722660},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":236,"freq":10,"inr":12383864},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":503,"freq":14,"inr":26394422},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":386,"freq":65,"inr":20254964},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":7,"freq":2,"inr":367318},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":10,"freq":2,"inr":524740},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":87,"freq":4,"inr":4565238},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"Shell_Change","isMgmt":false,"minutes":271,"freq":1,"inr":14220454},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":189,"freq":16,"inr":9917586},{"month":"Aug-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":63,"freq":5,"inr":3305862},{"month":"Aug-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":84,"freq":4,"inr":4407816},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":653,"freq":24,"inr":34265522},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":470,"freq":11,"inr":24662780},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":59,"freq":6,"inr":3095966},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":175,"freq":9,"inr":9182950},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":74,"freq":3,"inr":3883076},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":407,"freq":9,"inr":21356918},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Mill","code":"DRIVE_FAULT","isMgmt":false,"minutes":95,"freq":6,"inr":4985030},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Mill","code":"HYDRAULIC_LEAKAGE_IN_MILL","isMgmt":false,"minutes":18,"freq":1,"inr":944532},{"month":"Aug-25","eaf":"EAF-4","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":809,"freq":5,"inr":42451466},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":17,"freq":2,"inr":892058},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":6,"freq":1,"inr":314844},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":107,"freq":7,"inr":5614718},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":21,"freq":2,"inr":1101954},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":95,"freq":16,"inr":4985030},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":153,"freq":14,"inr":8028522},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":25,"freq":1,"inr":1311850},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":90,"freq":7,"inr":4722660},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":44,"freq":3,"inr":2308856},{"month":"Aug-25","eaf":"EAF-4","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":55,"freq":6,"inr":2886070},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-3/4 Oxy KT","isMgmt":false,"minutes":15,"freq":1,"inr":787110},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":3,"freq":1,"inr":157422},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":21,"freq":1,"inr":1101954},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Flow switch","isMgmt":false,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":49,"freq":7,"inr":2571226},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-PLC","isMgmt":false,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":4,"freq":1,"inr":209896},{"month":"Aug-25","eaf":"EAF-4","agency":"Electrical","code":"LRF-Breakdown","isMgmt":false,"minutes":35,"freq":2,"inr":1836590},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":20,"freq":4,"inr":1049480},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":80,"freq":9,"inr":4197920},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":66,"freq":8,"inr":3463284},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":12,"freq":1,"inr":629688},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":44,"freq":4,"inr":2308856},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":20,"freq":1,"inr":1049480},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":20,"freq":3,"inr":1049480},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"Oxygen_plant-Argon_Pressure_drop","isMgmt":false,"minutes":23,"freq":2,"inr":1206902},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":84,"freq":8,"inr":4407816},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"Power_plant-130_MW_Generation_drop","isMgmt":false,"minutes":6,"freq":1,"inr":314844},{"month":"Aug-25","eaf":"EAF-4","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":6,"freq":1,"inr":314844},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":179,"freq":2,"inr":9392846},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":22,"freq":2,"inr":1154428},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":16,"freq":2,"inr":839584},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":248,"freq":1,"inr":13013552},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":6,"freq":1,"inr":314844},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":28,"freq":3,"inr":1469272},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":46,"freq":7,"inr":2413804},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":20,"freq":3,"inr":1049480},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":10,"freq":2,"inr":524740},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":16,"freq":3,"inr":839584},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":12,"freq":1,"inr":629688},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":27,"freq":3,"inr":1416798},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":102,"freq":1,"inr":5352348},{"month":"Aug-25","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":107,"freq":9,"inr":5614718},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":16,"freq":2,"inr":839584},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":9,"freq":1,"inr":472266},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":20,"freq":3,"inr":1049480},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":10,"freq":1,"inr":524740},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":9,"freq":1,"inr":472266},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":11,"freq":1,"inr":577214},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Breakage","isMgmt":false,"minutes":87,"freq":2,"inr":4565238},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":356,"freq":51,"inr":18680744},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":60,"freq":13,"inr":3148440},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"Furnace_Inspection","isMgmt":false,"minutes":14,"freq":1,"inr":734636},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":41,"freq":10,"inr":2151434},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":20,"freq":2,"inr":1049480},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":17,"freq":1,"inr":892058},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":7,"freq":1,"inr":367318},{"month":"Aug-25","eaf":"EAF-4","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":10,"freq":2,"inr":524740},{"month":"Aug-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1100,"freq":4,"inr":57721400},{"month":"Aug-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":602,"freq":5,"inr":31589348},{"month":"Aug-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":145,"freq":2,"inr":7608730},{"month":"Aug-25","eaf":"EAF-4","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":28,"freq":6,"inr":1469272},{"month":"Aug-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":5,"freq":1,"inr":262370},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":453,"freq":13,"inr":23770722},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":138,"freq":8,"inr":7241412},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":310,"freq":9,"inr":16266940},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":689,"freq":112,"inr":36154586},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":77,"freq":16,"inr":4040498},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":187,"freq":37,"inr":9812638},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":371,"freq":23,"inr":19467854},{"month":"Aug-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":70,"freq":7,"inr":3673180},{"month":"Dec-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":57,"freq":3,"inr":3014103},{"month":"Dec-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":29,"freq":2,"inr":1533491},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":32,"freq":4,"inr":1692128},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":229,"freq":14,"inr":12109291},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":7,"freq":1,"inr":370153},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":30,"freq":2,"inr":1586370},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":36,"freq":3,"inr":1903644},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":88,"freq":8,"inr":4653352},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":23,"freq":1,"inr":1216217},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":459,"freq":10,"inr":24271461},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":125,"freq":2,"inr":6609875},{"month":"Dec-25","eaf":"EAF-1","agency":"CSP_Mill","code":"STRAND_CALIBRATION_PROBLEM","isMgmt":false,"minutes":125,"freq":2,"inr":6609875},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":40,"freq":4,"inr":2115160},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":17,"freq":2,"inr":898943},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":31,"freq":4,"inr":1639249},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":15,"freq":3,"inr":793185},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":26,"freq":1,"inr":1374854},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":177,"freq":11,"inr":9359583},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":55,"freq":4,"inr":2908345},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":34,"freq":3,"inr":1797886},{"month":"Dec-25","eaf":"EAF-1","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":35,"freq":1,"inr":1850765},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":8,"freq":2,"inr":423032},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Inclinometer","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":15,"freq":1,"inr":793185},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":15,"freq":1,"inr":793185},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Trafo","isMgmt":false,"minutes":13,"freq":2,"inr":687427},{"month":"Dec-25","eaf":"EAF-1","agency":"Electrical","code":"Fume_Extraction_system","isMgmt":false,"minutes":131,"freq":4,"inr":6927149},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":19,"freq":2,"inr":1004701},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":173,"freq":9,"inr":9148067},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":3513,"freq":160,"inr":185763927},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":183,"freq":8,"inr":9676857},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":21,"freq":1,"inr":1110459},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":83,"freq":13,"inr":4388957},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":71,"freq":9,"inr":3754409},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":199,"freq":9,"inr":10522921},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":19,"freq":2,"inr":1004701},{"month":"Dec-25","eaf":"EAF-1","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":101,"freq":1,"inr":5340779},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":30,"freq":3,"inr":1586370},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":25,"freq":1,"inr":1321975},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":8,"freq":1,"inr":423032},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":21,"freq":2,"inr":1110459},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":56,"freq":8,"inr":2961224},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":4,"freq":1,"inr":211516},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":31,"freq":3,"inr":1639249},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":33,"freq":4,"inr":1745007},{"month":"Dec-25","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":102,"freq":5,"inr":5393658},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":17,"freq":2,"inr":898943},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":238,"freq":28,"inr":12585202},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":129,"freq":17,"inr":6821391},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"Gunning","isMgmt":false,"minutes":3,"freq":1,"inr":158637},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":7,"freq":2,"inr":370153},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":68,"freq":6,"inr":3595772},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":16,"freq":1,"inr":846064},{"month":"Dec-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":21,"freq":4,"inr":1110459},{"month":"Dec-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":499,"freq":2,"inr":26386621},{"month":"Dec-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":79,"freq":2,"inr":4177441},{"month":"Dec-25","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":158,"freq":9,"inr":8354882},{"month":"Dec-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":82,"freq":5,"inr":4336078},{"month":"Dec-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":400,"freq":76,"inr":21151600},{"month":"Dec-25","eaf":"EAF-1","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":7,"freq":1,"inr":370153},{"month":"Dec-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":362,"freq":24,"inr":19142198},{"month":"Dec-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":10,"freq":1,"inr":528790},{"month":"Dec-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":118,"freq":5,"inr":6239722},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":128,"freq":4,"inr":6768512},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":188,"freq":11,"inr":9941252},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":74,"freq":5,"inr":3913046},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":122,"freq":7,"inr":6451238},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":120,"freq":8,"inr":6345480},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":346,"freq":14,"inr":18296134},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Mill","code":"DRIVE_FAULT_IN_COILER","isMgmt":false,"minutes":23,"freq":2,"inr":1216217},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":49,"freq":1,"inr":2591071},{"month":"Dec-25","eaf":"EAF-2","agency":"CSP_Mill","code":"STRAND_CALIBRATION_PROBLEM","isMgmt":false,"minutes":165,"freq":2,"inr":8725035},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":66,"freq":6,"inr":3490014},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":95,"freq":9,"inr":5023505},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":4,"freq":1,"inr":211516},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":31,"freq":4,"inr":1639249},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":8,"freq":2,"inr":423032},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":9,"freq":1,"inr":475911},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":143,"freq":10,"inr":7561697},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":25,"freq":2,"inr":1321975},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":91,"freq":8,"inr":4811989},{"month":"Dec-25","eaf":"EAF-2","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":54,"freq":1,"inr":2855466},{"month":"Dec-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":3,"freq":1,"inr":158637},{"month":"Dec-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":12,"freq":1,"inr":634548},{"month":"Dec-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":8,"freq":1,"inr":423032},{"month":"Dec-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":8,"freq":2,"inr":423032},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":33,"freq":5,"inr":1745007},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":9,"freq":2,"inr":475911},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":64,"freq":5,"inr":3384256},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":3031,"freq":210,"inr":160276249},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":295,"freq":11,"inr":15599305},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":95,"freq":1,"inr":5023505},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":33,"freq":6,"inr":1745007},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":65,"freq":11,"inr":3437135},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":154,"freq":14,"inr":8143366},{"month":"Dec-25","eaf":"EAF-2","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":181,"freq":3,"inr":9571099},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":13,"freq":1,"inr":687427},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":29,"freq":1,"inr":1533491},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":52,"freq":7,"inr":2749708},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":34,"freq":9,"inr":1797886},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":15,"freq":1,"inr":793185},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":30,"freq":1,"inr":1586370},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":158,"freq":12,"inr":8354882},{"month":"Dec-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":259,"freq":7,"inr":13695661},{"month":"Dec-25","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":2,"freq":1,"inr":105758},{"month":"Dec-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":327,"freq":44,"inr":17291433},{"month":"Dec-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":73,"freq":11,"inr":3860167},{"month":"Dec-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":25,"freq":2,"inr":1321975},{"month":"Dec-25","eaf":"EAF-2","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":21,"freq":2,"inr":1110459},{"month":"Dec-25","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":49,"freq":9,"inr":2591071},{"month":"Dec-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":566,"freq":4,"inr":29929514},{"month":"Dec-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":50,"freq":2,"inr":2643950},{"month":"Dec-25","eaf":"EAF-2","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":12,"freq":1,"inr":634548},{"month":"Dec-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":169,"freq":8,"inr":8936551},{"month":"Dec-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":78,"freq":3,"inr":4124562},{"month":"Dec-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":302,"freq":67,"inr":15969458},{"month":"Dec-25","eaf":"EAF-2","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":28,"freq":1,"inr":1480612},{"month":"Dec-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":182,"freq":14,"inr":9623978},{"month":"Dec-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":91,"freq":4,"inr":4811989},{"month":"Dec-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":237,"freq":3,"inr":12532323},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":15,"freq":1,"inr":793185},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":396,"freq":7,"inr":20940084},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":12,"freq":1,"inr":634548},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":59,"freq":2,"inr":3119861},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":46,"freq":2,"inr":2432434},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":27,"freq":1,"inr":1427733},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":13,"freq":1,"inr":687427},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":84,"freq":2,"inr":4441836},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":243,"freq":11,"inr":12849597},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Mill","code":"DRIVE_FAULT_IN_COILER","isMgmt":false,"minutes":9,"freq":1,"inr":475911},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":87,"freq":1,"inr":4600473},{"month":"Dec-25","eaf":"EAF-3","agency":"CSP_Mill","code":"STRAND_CALIBRATION_PROBLEM","isMgmt":false,"minutes":115,"freq":1,"inr":6081085},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":36,"freq":2,"inr":1903644},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":176,"freq":8,"inr":9306704},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":36,"freq":3,"inr":1903644},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":45,"freq":7,"inr":2379555},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":84,"freq":12,"inr":4441836},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":138,"freq":7,"inr":7297302},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":57,"freq":4,"inr":3014103},{"month":"Dec-25","eaf":"EAF-3","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":50,"freq":4,"inr":2643950},{"month":"Dec-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":91,"freq":4,"inr":4811989},{"month":"Dec-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":10,"freq":1,"inr":528790},{"month":"Dec-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":13,"freq":3,"inr":687427},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":11,"freq":1,"inr":581669},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":102,"freq":5,"inr":5393658},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":2674,"freq":160,"inr":141398446},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":157,"freq":9,"inr":8302003},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Lime_Shortage","isMgmt":false,"minutes":10,"freq":1,"inr":528790},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":57,"freq":7,"inr":3014103},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":120,"freq":16,"inr":6345480},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":141,"freq":10,"inr":7455939},{"month":"Dec-25","eaf":"EAF-3","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":116,"freq":3,"inr":6133964},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_FlapperClosing","isMgmt":false,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":18,"freq":2,"inr":951822},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":13,"freq":1,"inr":687427},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":8,"freq":1,"inr":423032},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":7,"freq":2,"inr":370153},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":23,"freq":1,"inr":1216217},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":24,"freq":3,"inr":1269096},{"month":"Dec-25","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":62,"freq":2,"inr":3278498},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":13,"freq":3,"inr":687427},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":344,"freq":41,"inr":18190376},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":46,"freq":9,"inr":2432434},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":3,"freq":1,"inr":158637},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":54,"freq":2,"inr":2855466},{"month":"Dec-25","eaf":"EAF-3","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":10,"freq":1,"inr":528790},{"month":"Dec-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":649,"freq":3,"inr":34318471},{"month":"Dec-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":70,"freq":2,"inr":3701530},{"month":"Dec-25","eaf":"EAF-3","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-3","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":23,"freq":1,"inr":1216217},{"month":"Dec-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":186,"freq":10,"inr":9835494},{"month":"Dec-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":124,"freq":7,"inr":6556996},{"month":"Dec-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":249,"freq":46,"inr":13166871},{"month":"Dec-25","eaf":"EAF-3","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":20,"freq":3,"inr":1057580},{"month":"Dec-25","eaf":"EAF-3","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":17,"freq":2,"inr":898943},{"month":"Dec-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":164,"freq":14,"inr":8672156},{"month":"Dec-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":79,"freq":8,"inr":4177441},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":196,"freq":6,"inr":10364284},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":107,"freq":5,"inr":5658053},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":87,"freq":4,"inr":4600473},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":85,"freq":5,"inr":4494715},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":63,"freq":3,"inr":3331377},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":389,"freq":11,"inr":20569931},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-4","agency":"CSP_Mill","code":"STRAND_CALIBRATION_PROBLEM","isMgmt":false,"minutes":118,"freq":5,"inr":6239722},{"month":"Dec-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":197,"freq":8,"inr":10417163},{"month":"Dec-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":74,"freq":9,"inr":3913046},{"month":"Dec-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":123,"freq":14,"inr":6504117},{"month":"Dec-25","eaf":"EAF-4","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":182,"freq":5,"inr":9623978},{"month":"Dec-25","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":35,"freq":3,"inr":1850765},{"month":"Dec-25","eaf":"EAF-4","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":75,"freq":5,"inr":3965925},{"month":"Dec-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Inclinometer","isMgmt":false,"minutes":13,"freq":1,"inr":687427},{"month":"Dec-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":22,"freq":3,"inr":1163338},{"month":"Dec-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":35,"freq":7,"inr":1850765},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":8,"freq":1,"inr":423032},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":20,"freq":1,"inr":1057580},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":502,"freq":7,"inr":26545258},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":2781,"freq":172,"inr":147056499},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":179,"freq":9,"inr":9465341},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":167,"freq":15,"inr":8830793},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":21,"freq":1,"inr":1110459},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":50,"freq":8,"inr":2643950},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":294,"freq":12,"inr":15546426},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":17,"freq":2,"inr":898943},{"month":"Dec-25","eaf":"EAF-4","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":109,"freq":3,"inr":5763811},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":6,"freq":1,"inr":317274},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":16,"freq":1,"inr":846064},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":34,"freq":4,"inr":1797886},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":25,"freq":3,"inr":1321975},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":36,"freq":4,"inr":1903644},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":99,"freq":3,"inr":5235021},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":60,"freq":1,"inr":3172740},{"month":"Dec-25","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":23,"freq":2,"inr":1216217},{"month":"Dec-25","eaf":"EAF-4","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":8,"freq":1,"inr":423032},{"month":"Dec-25","eaf":"EAF-4","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":4,"freq":1,"inr":211516},{"month":"Dec-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":308,"freq":39,"inr":16286732},{"month":"Dec-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":84,"freq":13,"inr":4441836},{"month":"Dec-25","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":7,"freq":1,"inr":370153},{"month":"Dec-25","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":578,"freq":3,"inr":30564062},{"month":"Dec-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":82,"freq":2,"inr":4336078},{"month":"Dec-25","eaf":"EAF-4","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":4,"freq":1,"inr":211516},{"month":"Dec-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":7,"freq":2,"inr":370153},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":7,"freq":1,"inr":370153},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":70,"freq":7,"inr":3701530},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":139,"freq":9,"inr":7350181},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":301,"freq":6,"inr":15916579},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":214,"freq":35,"inr":11316106},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":23,"freq":3,"inr":1216217},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":5,"freq":1,"inr":264395},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":90,"freq":1,"inr":4759110},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":311,"freq":28,"inr":16445369},{"month":"Dec-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":47,"freq":7,"inr":2485313},{"month":"Feb-26","eaf":"EAF-1","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":89,"freq":6,"inr":4744768},{"month":"Feb-26","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":117,"freq":11,"inr":6237504},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":94,"freq":7,"inr":5011328},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":244,"freq":7,"inr":13008128},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":41,"freq":2,"inr":2185792},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":208,"freq":6,"inr":11088896},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":76,"freq":2,"inr":4051712},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":34,"freq":3,"inr":1812608},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster_General Maintenance","isMgmt":false,"minutes":55,"freq":1,"inr":2932160},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":533,"freq":4,"inr":28415296},{"month":"Feb-26","eaf":"EAF-1","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":64,"freq":1,"inr":3411968},{"month":"Feb-26","eaf":"EAF-1","agency":"Crane","code":"Billet_DSL","isMgmt":false,"minutes":16,"freq":1,"inr":852992},{"month":"Feb-26","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":24,"freq":3,"inr":1279488},{"month":"Feb-26","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":150,"freq":13,"inr":7996800},{"month":"Feb-26","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":303,"freq":26,"inr":16153536},{"month":"Feb-26","eaf":"EAF-1","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":11,"freq":1,"inr":586432},{"month":"Feb-26","eaf":"EAF-1","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":25,"freq":1,"inr":1332800},{"month":"Feb-26","eaf":"EAF-1","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":7,"freq":1,"inr":373184},{"month":"Feb-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":33,"freq":1,"inr":1759296},{"month":"Feb-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":18,"freq":2,"inr":959616},{"month":"Feb-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":17,"freq":2,"inr":906304},{"month":"Feb-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":13,"freq":1,"inr":693056},{"month":"Feb-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":7,"freq":1,"inr":373184},{"month":"Feb-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-TDR","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":20,"freq":3,"inr":1066240},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":7,"freq":2,"inr":373184},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":137,"freq":2,"inr":7303744},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":2268,"freq":181,"inr":120911616},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":153,"freq":16,"inr":8156736},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":32,"freq":2,"inr":1705984},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":354,"freq":44,"inr":18872448},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":43,"freq":8,"inr":2292416},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":10,"freq":1,"inr":533120},{"month":"Feb-26","eaf":"EAF-1","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":22,"freq":2,"inr":1172864},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":4,"freq":1,"inr":213248},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":40,"freq":2,"inr":2132480},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":31,"freq":3,"inr":1652672},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":9,"freq":2,"inr":479808},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":29,"freq":1,"inr":1546048},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":44,"freq":2,"inr":2345728},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":14,"freq":1,"inr":746368},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":11,"freq":2,"inr":586432},{"month":"Feb-26","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":363,"freq":10,"inr":19352256},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":11,"freq":1,"inr":586432},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":14,"freq":1,"inr":746368},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":165,"freq":22,"inr":8796480},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":31,"freq":5,"inr":1652672},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":68,"freq":4,"inr":3625216},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","code":"Slagpit_Cleaning","isMgmt":true,"minutes":49,"freq":3,"inr":2612288},{"month":"Feb-26","eaf":"EAF-1","agency":"Operations","code":"Unknown","isMgmt":false,"minutes":6,"freq":1,"inr":319872},{"month":"Feb-26","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":695,"freq":6,"inr":37051840},{"month":"Feb-26","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-1","agency":"Quality_Lab","code":"Spectro_breakdown","isMgmt":false,"minutes":14,"freq":2,"inr":746368},{"month":"Feb-26","eaf":"EAF-1","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":7,"freq":1,"inr":373184},{"month":"Feb-26","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":114,"freq":6,"inr":6077568},{"month":"Feb-26","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":58,"freq":3,"inr":3092096},{"month":"Feb-26","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":289,"freq":65,"inr":15407168},{"month":"Feb-26","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":305,"freq":18,"inr":16260160},{"month":"Feb-26","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":85,"freq":4,"inr":4531520},{"month":"Feb-26","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":20,"freq":1,"inr":1066240},{"month":"Feb-26","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":227,"freq":8,"inr":12101824},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":323,"freq":5,"inr":17219776},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":202,"freq":7,"inr":10769024},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":31,"freq":2,"inr":1652672},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":149,"freq":4,"inr":7943488},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":17,"freq":1,"inr":906304},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":239,"freq":3,"inr":12741568},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":469,"freq":4,"inr":25003328},{"month":"Feb-26","eaf":"EAF-2","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":43,"freq":3,"inr":2292416},{"month":"Feb-26","eaf":"EAF-2","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":10,"freq":1,"inr":533120},{"month":"Feb-26","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":79,"freq":2,"inr":4211648},{"month":"Feb-26","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":108,"freq":12,"inr":5757696},{"month":"Feb-26","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":398,"freq":44,"inr":21218176},{"month":"Feb-26","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":116,"freq":3,"inr":6184192},{"month":"Feb-26","eaf":"EAF-2","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":84,"freq":2,"inr":4478208},{"month":"Feb-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":25,"freq":4,"inr":1332800},{"month":"Feb-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":8,"freq":1,"inr":426496},{"month":"Feb-26","eaf":"EAF-2","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":28,"freq":4,"inr":1492736},{"month":"Feb-26","eaf":"EAF-2","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":29,"freq":1,"inr":1546048},{"month":"Feb-26","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":2879,"freq":249,"inr":153485248},{"month":"Feb-26","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":201,"freq":20,"inr":10715712},{"month":"Feb-26","eaf":"EAF-2","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":31,"freq":1,"inr":1652672},{"month":"Feb-26","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":29,"freq":4,"inr":1546048},{"month":"Feb-26","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":35,"freq":5,"inr":1865920},{"month":"Feb-26","eaf":"EAF-2","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":420,"freq":4,"inr":22391040},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":7,"freq":1,"inr":373184},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":25,"freq":1,"inr":1332800},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":15,"freq":3,"inr":799680},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":10,"freq":1,"inr":533120},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":37,"freq":2,"inr":1972544},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":9,"freq":1,"inr":479808},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":26,"freq":3,"inr":1386112},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":62,"freq":3,"inr":3305344},{"month":"Feb-26","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":72,"freq":9,"inr":3838464},{"month":"Feb-26","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":140,"freq":22,"inr":7463680},{"month":"Feb-26","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":29,"freq":5,"inr":1546048},{"month":"Feb-26","eaf":"EAF-2","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":4,"freq":1,"inr":213248},{"month":"Feb-26","eaf":"EAF-2","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":9,"freq":1,"inr":479808},{"month":"Feb-26","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":68,"freq":3,"inr":3625216},{"month":"Feb-26","eaf":"EAF-2","agency":"Operations","code":"Unknown","isMgmt":false,"minutes":13,"freq":2,"inr":693056},{"month":"Feb-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":580,"freq":5,"inr":30920960},{"month":"Feb-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":60,"freq":2,"inr":3198720},{"month":"Feb-26","eaf":"EAF-2","agency":"Quality_Lab","code":"Spectro_breakdown","isMgmt":false,"minutes":8,"freq":2,"inr":426496},{"month":"Feb-26","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":195,"freq":10,"inr":10395840},{"month":"Feb-26","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":129,"freq":5,"inr":6877248},{"month":"Feb-26","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":339,"freq":61,"inr":18072768},{"month":"Feb-26","eaf":"EAF-2","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":12,"freq":1,"inr":639744},{"month":"Feb-26","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":230,"freq":19,"inr":12261760},{"month":"Feb-26","eaf":"EAF-3","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":196,"freq":7,"inr":10449152},{"month":"Feb-26","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":87,"freq":5,"inr":4638144},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":95,"freq":5,"inr":5064640},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":63,"freq":4,"inr":3358656},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":151,"freq":8,"inr":8050112},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":31,"freq":3,"inr":1652672},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":62,"freq":2,"inr":3305344},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":27,"freq":2,"inr":1439424},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster_General Maintenance","isMgmt":false,"minutes":49,"freq":2,"inr":2612288},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":496,"freq":2,"inr":26442752},{"month":"Feb-26","eaf":"EAF-3","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":122,"freq":4,"inr":6504064},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":12,"freq":1,"inr":639744},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":129,"freq":6,"inr":6877248},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":40,"freq":5,"inr":2132480},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":19,"freq":2,"inr":1012928},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":22,"freq":4,"inr":1172864},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":27,"freq":2,"inr":1439424},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":126,"freq":4,"inr":6717312},{"month":"Feb-26","eaf":"EAF-3","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":15,"freq":2,"inr":799680},{"month":"Feb-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-3/4 Oxy KT","isMgmt":false,"minutes":112,"freq":1,"inr":5970944},{"month":"Feb-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":17,"freq":1,"inr":906304},{"month":"Feb-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":15,"freq":2,"inr":799680},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":19,"freq":2,"inr":1012928},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":28,"freq":2,"inr":1492736},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":1861,"freq":194,"inr":99213632},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":68,"freq":9,"inr":3625216},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":75,"freq":3,"inr":3998400},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":115,"freq":9,"inr":6130880},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":62,"freq":9,"inr":3305344},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":24,"freq":2,"inr":1279488},{"month":"Feb-26","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":13,"freq":1,"inr":693056},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":24,"freq":3,"inr":1279488},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":7,"freq":1,"inr":373184},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":16,"freq":1,"inr":852992},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":7,"freq":1,"inr":373184},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":51,"freq":4,"inr":2718912},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":85,"freq":1,"inr":4531520},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":39,"freq":7,"inr":2079168},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":38,"freq":2,"inr":2025856},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":237,"freq":2,"inr":12634944},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":7,"freq":1,"inr":373184},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":15,"freq":1,"inr":799680},{"month":"Feb-26","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":120,"freq":4,"inr":6397440},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":94,"freq":12,"inr":5011328},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":290,"freq":41,"inr":15460480},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":59,"freq":9,"inr":3145408},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":7,"freq":1,"inr":373184},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":6,"freq":1,"inr":319872},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":25,"freq":2,"inr":1332800},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":8,"freq":1,"inr":426496},{"month":"Feb-26","eaf":"EAF-3","agency":"Operations","code":"Unknown","isMgmt":false,"minutes":67,"freq":3,"inr":3571904},{"month":"Feb-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":345,"freq":2,"inr":18392640},{"month":"Feb-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":570,"freq":2,"inr":30387840},{"month":"Feb-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":33,"freq":1,"inr":1759296},{"month":"Feb-26","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":125,"freq":7,"inr":6664000},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":109,"freq":6,"inr":5811008},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":157,"freq":27,"inr":8369984},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":10,"freq":1,"inr":533120},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":214,"freq":13,"inr":11408768},{"month":"Feb-26","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":20,"freq":2,"inr":1066240},{"month":"Feb-26","eaf":"EAF-4","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":62,"freq":4,"inr":3305344},{"month":"Feb-26","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":58,"freq":4,"inr":3092096},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":23,"freq":3,"inr":1226176},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":100,"freq":5,"inr":5331200},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":125,"freq":7,"inr":6664000},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":54,"freq":2,"inr":2878848},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":42,"freq":3,"inr":2239104},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":488,"freq":3,"inr":26016256},{"month":"Feb-26","eaf":"EAF-4","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":48,"freq":4,"inr":2558976},{"month":"Feb-26","eaf":"EAF-4","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":10,"freq":2,"inr":533120},{"month":"Feb-26","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":175,"freq":9,"inr":9329600},{"month":"Feb-26","eaf":"EAF-4","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":11,"freq":1,"inr":586432},{"month":"Feb-26","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":35,"freq":3,"inr":1865920},{"month":"Feb-26","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":42,"freq":4,"inr":2239104},{"month":"Feb-26","eaf":"EAF-4","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":14,"freq":1,"inr":746368},{"month":"Feb-26","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":115,"freq":7,"inr":6130880},{"month":"Feb-26","eaf":"EAF-4","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":2353,"freq":228,"inr":125443136},{"month":"Feb-26","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":123,"freq":17,"inr":6557376},{"month":"Feb-26","eaf":"EAF-4","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":122,"freq":6,"inr":6504064},{"month":"Feb-26","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":296,"freq":25,"inr":15780352},{"month":"Feb-26","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":47,"freq":7,"inr":2505664},{"month":"Feb-26","eaf":"EAF-4","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":30,"freq":1,"inr":1599360},{"month":"Feb-26","eaf":"EAF-4","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":53,"freq":1,"inr":2825536},{"month":"Feb-26","eaf":"EAF-4","agency":"External","code":"Power_plant-SVC_Trip_from_switchyard","isMgmt":false,"minutes":160,"freq":1,"inr":8529920},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":10,"freq":1,"inr":533120},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":11,"freq":1,"inr":586432},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":8,"freq":1,"inr":426496},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":12,"freq":1,"inr":639744},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":56,"freq":8,"inr":2985472},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":61,"freq":3,"inr":3252032},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":45,"freq":3,"inr":2399040},{"month":"Feb-26","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":289,"freq":7,"inr":15407168},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":16,"freq":2,"inr":852992},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":227,"freq":29,"inr":12101824},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":113,"freq":17,"inr":6024256},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":6,"freq":1,"inr":319872},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":6,"freq":1,"inr":319872},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":12,"freq":1,"inr":639744},{"month":"Feb-26","eaf":"EAF-4","agency":"Operations","code":"Unknown","isMgmt":false,"minutes":17,"freq":2,"inr":906304},{"month":"Feb-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":90,"freq":1,"inr":4798080},{"month":"Feb-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":575,"freq":3,"inr":30654400},{"month":"Feb-26","eaf":"EAF-4","agency":"Quality_Lab","code":"Spectro_breakdown","isMgmt":false,"minutes":5,"freq":1,"inr":266560},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":13,"freq":1,"inr":693056},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":16,"freq":2,"inr":852992},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":117,"freq":7,"inr":6237504},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":218,"freq":10,"inr":11622016},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":109,"freq":15,"inr":5811008},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":37,"freq":1,"inr":1972544},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":54,"freq":3,"inr":2878848},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":131,"freq":11,"inr":6983872},{"month":"Feb-26","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":5,"freq":1,"inr":266560},{"month":"Jan-26","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":229,"freq":20,"inr":12246233},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":85,"freq":8,"inr":4545545},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":114,"freq":4,"inr":6096378},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":26,"freq":1,"inr":1390402},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":59,"freq":4,"inr":3155143},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":67,"freq":4,"inr":3582959},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":636,"freq":14,"inr":34011372},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":34,"freq":3,"inr":1818218},{"month":"Jan-26","eaf":"EAF-1","agency":"CSP_Mill","code":"DRIVE_FAULT","isMgmt":false,"minutes":10,"freq":1,"inr":534770},{"month":"Jan-26","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":28,"freq":2,"inr":1497356},{"month":"Jan-26","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":23,"freq":2,"inr":1229971},{"month":"Jan-26","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":85,"freq":9,"inr":4545545},{"month":"Jan-26","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":3,"freq":1,"inr":160431},{"month":"Jan-26","eaf":"EAF-1","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":14,"freq":1,"inr":748678},{"month":"Jan-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":4,"freq":1,"inr":213908},{"month":"Jan-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":20,"freq":3,"inr":1069540},{"month":"Jan-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Mast/Arm-1/2/3","isMgmt":false,"minutes":349,"freq":2,"inr":18663473},{"month":"Jan-26","eaf":"EAF-1","agency":"Electrical","code":"Fume_Extraction_system","isMgmt":false,"minutes":8,"freq":1,"inr":427816},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":14,"freq":2,"inr":748678},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":7,"freq":1,"inr":374339},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":3832,"freq":284,"inr":204923864},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":208,"freq":4,"inr":11123216},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"EAF-Consent","isMgmt":false,"minutes":9,"freq":1,"inr":481293},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":20,"freq":1,"inr":1069540},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":115,"freq":15,"inr":6149855},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":27,"freq":5,"inr":1443879},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":620,"freq":29,"inr":33155740},{"month":"Jan-26","eaf":"EAF-1","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":30,"freq":2,"inr":1604310},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":144,"freq":10,"inr":7700688},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":20,"freq":1,"inr":1069540},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":341,"freq":1,"inr":18235657},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":27,"freq":3,"inr":1443879},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":7,"freq":1,"inr":374339},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":48,"freq":3,"inr":2566896},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":130,"freq":5,"inr":6952010},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":36,"freq":2,"inr":1925172},{"month":"Jan-26","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":9,"freq":1,"inr":481293},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":22,"freq":2,"inr":1176494},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":12,"freq":2,"inr":641724},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":124,"freq":18,"inr":6631148},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":17,"freq":3,"inr":909109},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","code":"Furnace_Inspection","isMgmt":false,"minutes":25,"freq":1,"inr":1336925},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":130,"freq":5,"inr":6952010},{"month":"Jan-26","eaf":"EAF-1","agency":"Operations","code":"Tapping_TrackJam","isMgmt":false,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":802,"freq":5,"inr":42888554},{"month":"Jan-26","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":282,"freq":2,"inr":15080514},{"month":"Jan-26","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":20,"freq":1,"inr":1069540},{"month":"Jan-26","eaf":"EAF-1","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":17,"freq":2,"inr":909109},{"month":"Jan-26","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample missing","isMgmt":false,"minutes":10,"freq":1,"inr":534770},{"month":"Jan-26","eaf":"EAF-1","agency":"Quality_Lab","code":"Spectro_breakdown","isMgmt":false,"minutes":6,"freq":1,"inr":320862},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":33,"freq":2,"inr":1764741},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":74,"freq":4,"inr":3957298},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":62,"freq":5,"inr":3315574},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":273,"freq":56,"inr":14599221},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":12,"freq":1,"inr":641724},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":333,"freq":23,"inr":17807841},{"month":"Jan-26","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":49,"freq":4,"inr":2620373},{"month":"Jan-26","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":18,"freq":1,"inr":962586},{"month":"Jan-26","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":162,"freq":11,"inr":8663274},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":230,"freq":4,"inr":12299710},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":157,"freq":2,"inr":8395889},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":10,"freq":1,"inr":534770},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":204,"freq":5,"inr":10909308},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":205,"freq":11,"inr":10962785},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":29,"freq":2,"inr":1550833},{"month":"Jan-26","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":52,"freq":6,"inr":2780804},{"month":"Jan-26","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":73,"freq":7,"inr":3903821},{"month":"Jan-26","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":82,"freq":7,"inr":4385114},{"month":"Jan-26","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":26,"freq":3,"inr":1390402},{"month":"Jan-26","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":58,"freq":7,"inr":3101666},{"month":"Jan-26","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":35,"freq":1,"inr":1871695},{"month":"Jan-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":37,"freq":6,"inr":1978649},{"month":"Jan-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":4,"freq":1,"inr":213908},{"month":"Jan-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-RTD","isMgmt":false,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":14,"freq":3,"inr":748678},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":19,"freq":4,"inr":1016063},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":30,"freq":3,"inr":1604310},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":8,"freq":1,"inr":427816},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":4265,"freq":309,"inr":228079405},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":11,"freq":1,"inr":588247},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":32,"freq":5,"inr":1711264},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":15,"freq":2,"inr":802155},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":371,"freq":29,"inr":19839967},{"month":"Jan-26","eaf":"EAF-2","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":9,"freq":1,"inr":481293},{"month":"Jan-26","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":114,"freq":1,"inr":6096378},{"month":"Jan-26","eaf":"EAF-2","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":8,"freq":1,"inr":427816},{"month":"Jan-26","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":72,"freq":9,"inr":3850344},{"month":"Jan-26","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":19,"freq":1,"inr":1016063},{"month":"Jan-26","eaf":"EAF-2","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":6,"freq":1,"inr":320862},{"month":"Jan-26","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":152,"freq":8,"inr":8128504},{"month":"Jan-26","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":186,"freq":7,"inr":9946722},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":16,"freq":1,"inr":855632},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":13,"freq":2,"inr":695201},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":3,"freq":1,"inr":160431},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":137,"freq":19,"inr":7326349},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":48,"freq":9,"inr":2566896},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":145,"freq":6,"inr":7754165},{"month":"Jan-26","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":7,"freq":1,"inr":374339},{"month":"Jan-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":90,"freq":2,"inr":4812930},{"month":"Jan-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":799,"freq":2,"inr":42728123},{"month":"Jan-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":279,"freq":2,"inr":14920083},{"month":"Jan-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":135,"freq":3,"inr":7219395},{"month":"Jan-26","eaf":"EAF-2","agency":"Quality_Lab","code":"Spectro_breakdown","isMgmt":false,"minutes":6,"freq":1,"inr":320862},{"month":"Jan-26","eaf":"EAF-2","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":22,"freq":1,"inr":1176494},{"month":"Jan-26","eaf":"EAF-2","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":36,"freq":3,"inr":1925172},{"month":"Jan-26","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":123,"freq":6,"inr":6577671},{"month":"Jan-26","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":22,"freq":2,"inr":1176494},{"month":"Jan-26","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":315,"freq":63,"inr":16845255},{"month":"Jan-26","eaf":"EAF-2","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":17,"freq":1,"inr":909109},{"month":"Jan-26","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":267,"freq":19,"inr":14278359},{"month":"Jan-26","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":145,"freq":6,"inr":7754165},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":177,"freq":12,"inr":9465429},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":20,"freq":1,"inr":1069540},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":25,"freq":2,"inr":1336925},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":118,"freq":7,"inr":6310286},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":293,"freq":17,"inr":15668761},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":33,"freq":1,"inr":1764741},{"month":"Jan-26","eaf":"EAF-3","agency":"CSP_Mill","code":"DRIVE_FAULT_IN_COILER","isMgmt":false,"minutes":17,"freq":1,"inr":909109},{"month":"Jan-26","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":208,"freq":13,"inr":11123216},{"month":"Jan-26","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":34,"freq":6,"inr":1818218},{"month":"Jan-26","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":8,"freq":1,"inr":427816},{"month":"Jan-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":506,"freq":5,"inr":27059362},{"month":"Jan-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Hydraulic","isMgmt":false,"minutes":20,"freq":2,"inr":1069540},{"month":"Jan-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":19,"freq":3,"inr":1016063},{"month":"Jan-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Pressure_switch","isMgmt":false,"minutes":19,"freq":1,"inr":1016063},{"month":"Jan-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-RTD","isMgmt":false,"minutes":4,"freq":1,"inr":213908},{"month":"Jan-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":4,"freq":1,"inr":213908},{"month":"Jan-26","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":12,"freq":2,"inr":641724},{"month":"Jan-26","eaf":"EAF-3","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":6,"freq":1,"inr":320862},{"month":"Jan-26","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":3666,"freq":304,"inr":196046682},{"month":"Jan-26","eaf":"EAF-3","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":92,"freq":2,"inr":4919884},{"month":"Jan-26","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":77,"freq":7,"inr":4117729},{"month":"Jan-26","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":19,"freq":3,"inr":1016063},{"month":"Jan-26","eaf":"EAF-3","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":346,"freq":18,"inr":18503042},{"month":"Jan-26","eaf":"EAF-3","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":154,"freq":6,"inr":8235458},{"month":"Jan-26","eaf":"EAF-3","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":30,"freq":2,"inr":1604310},{"month":"Jan-26","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":17,"freq":3,"inr":909109},{"month":"Jan-26","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":10,"freq":1,"inr":534770},{"month":"Jan-26","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":14,"freq":2,"inr":748678},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":6,"freq":1,"inr":320862},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":15,"freq":2,"inr":802155},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":17,"freq":1,"inr":909109},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":168,"freq":25,"inr":8984136},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":29,"freq":6,"inr":1550833},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":7,"freq":1,"inr":374339},{"month":"Jan-26","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":29,"freq":2,"inr":1550833},{"month":"Jan-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":905,"freq":6,"inr":48396685},{"month":"Jan-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":527,"freq":2,"inr":28182379},{"month":"Jan-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":70,"freq":2,"inr":3743390},{"month":"Jan-26","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":16,"freq":1,"inr":855632},{"month":"Jan-26","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":145,"freq":6,"inr":7754165},{"month":"Jan-26","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":143,"freq":24,"inr":7647211},{"month":"Jan-26","eaf":"EAF-3","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":10,"freq":1,"inr":534770},{"month":"Jan-26","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":239,"freq":17,"inr":12781003},{"month":"Jan-26","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":33,"freq":1,"inr":1764741},{"month":"Jan-26","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":91,"freq":10,"inr":4866407},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":204,"freq":5,"inr":10909308},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":94,"freq":5,"inr":5026838},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":73,"freq":7,"inr":3903821},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":82,"freq":5,"inr":4385114},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":519,"freq":15,"inr":27754563},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":30,"freq":2,"inr":1604310},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":81,"freq":4,"inr":4331637},{"month":"Jan-26","eaf":"EAF-4","agency":"CSP_Mill","code":"DRIVE_FAULT_IN_COILER","isMgmt":false,"minutes":15,"freq":1,"inr":802155},{"month":"Jan-26","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":145,"freq":14,"inr":7754165},{"month":"Jan-26","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":82,"freq":9,"inr":4385114},{"month":"Jan-26","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":31,"freq":5,"inr":1657787},{"month":"Jan-26","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":11,"freq":2,"inr":588247},{"month":"Jan-26","eaf":"EAF-4","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":7,"freq":1,"inr":374339},{"month":"Jan-26","eaf":"EAF-4","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":21,"freq":2,"inr":1123017},{"month":"Jan-26","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":4046,"freq":339,"inr":216367942},{"month":"Jan-26","eaf":"EAF-4","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":67,"freq":4,"inr":3582959},{"month":"Jan-26","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":153,"freq":12,"inr":8181981},{"month":"Jan-26","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":25,"freq":4,"inr":1336925},{"month":"Jan-26","eaf":"EAF-4","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":246,"freq":20,"inr":13155342},{"month":"Jan-26","eaf":"EAF-4","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":92,"freq":5,"inr":4919884},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":16,"freq":1,"inr":855632},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":6,"freq":1,"inr":320862},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":20,"freq":2,"inr":1069540},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":8,"freq":1,"inr":427816},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":83,"freq":2,"inr":4438591},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":17,"freq":1,"inr":909109},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":76,"freq":5,"inr":4064252},{"month":"Jan-26","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":150,"freq":7,"inr":8021550},{"month":"Jan-26","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":21,"freq":2,"inr":1123017},{"month":"Jan-26","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":249,"freq":34,"inr":13315773},{"month":"Jan-26","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":51,"freq":9,"inr":2727327},{"month":"Jan-26","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":19,"freq":4,"inr":1016063},{"month":"Jan-26","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":38,"freq":3,"inr":2032126},{"month":"Jan-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":90,"freq":1,"inr":4812930},{"month":"Jan-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":960,"freq":2,"inr":51337920},{"month":"Jan-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":590,"freq":4,"inr":31551430},{"month":"Jan-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":60,"freq":2,"inr":3208620},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":94,"freq":6,"inr":5026838},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":16,"freq":2,"inr":855632},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":112,"freq":7,"inr":5989424},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":123,"freq":7,"inr":6577671},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":38,"freq":7,"inr":2032126},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":5,"freq":1,"inr":267385},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":319,"freq":21,"inr":17059163},{"month":"Jan-26","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":8,"freq":1,"inr":427816},{"month":"Jul-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":18,"freq":1,"inr":928386},{"month":"Jul-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":35,"freq":6,"inr":1805195},{"month":"Jul-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":200,"freq":12,"inr":10315400},{"month":"Jul-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":200,"freq":5,"inr":10315400},{"month":"Jul-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":28,"freq":2,"inr":1444156},{"month":"Jul-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":265,"freq":14,"inr":13667905},{"month":"Jul-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":595,"freq":19,"inr":30688315},{"month":"Jul-25","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":20,"freq":4,"inr":1031540},{"month":"Jul-25","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":12,"freq":2,"inr":618924},{"month":"Jul-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":306,"freq":42,"inr":15782562},{"month":"Jul-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":141,"freq":11,"inr":7272357},{"month":"Jul-25","eaf":"EAF-1","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":20,"freq":1,"inr":1031540},{"month":"Jul-25","eaf":"EAF-1","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":14,"freq":1,"inr":722078},{"month":"Jul-25","eaf":"EAF-1","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":95,"freq":2,"inr":4899815},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":8,"freq":2,"inr":412616},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":6,"freq":1,"inr":309462},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":49,"freq":5,"inr":2527273},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Electrode_1/2/3","isMgmt":false,"minutes":20,"freq":1,"inr":1031540},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Flow switch","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":27,"freq":3,"inr":1392579},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-PLC","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":15,"freq":2,"inr":773655},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-TDR","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Trafo","isMgmt":false,"minutes":3,"freq":1,"inr":154731},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-1","agency":"Electrical","code":"Ladle_Centering_Problem","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":67,"freq":6,"inr":3455659},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":14,"freq":2,"inr":722078},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":4088,"freq":140,"inr":210846776},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":114,"freq":8,"inr":5879778},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":75,"freq":3,"inr":3868275},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Lime_Shortage","isMgmt":false,"minutes":227,"freq":19,"inr":11707979},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":483,"freq":56,"inr":24911691},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":88,"freq":1,"inr":4538776},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":49,"freq":7,"inr":2527273},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":165,"freq":2,"inr":8510205},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":85,"freq":5,"inr":4384045},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":35,"freq":3,"inr":1805195},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":8,"freq":1,"inr":412616},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":5,"freq":2,"inr":257885},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":15,"freq":3,"inr":773655},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":175,"freq":2,"inr":9025975},{"month":"Jul-25","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":72,"freq":4,"inr":3713544},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":43,"freq":6,"inr":2217811},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":20,"freq":3,"inr":1031540},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":460,"freq":54,"inr":23725420},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":47,"freq":7,"inr":2424119},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":10,"freq":2,"inr":515770},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":113,"freq":10,"inr":5828201},{"month":"Jul-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":8,"freq":1,"inr":412616},{"month":"Jul-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":827,"freq":3,"inr":42654179},{"month":"Jul-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":30,"freq":1,"inr":1547310},{"month":"Jul-25","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":8,"freq":1,"inr":412616},{"month":"Jul-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":155,"freq":8,"inr":7994435},{"month":"Jul-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":56,"freq":5,"inr":2888312},{"month":"Jul-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":882,"freq":145,"inr":45490914},{"month":"Jul-25","eaf":"EAF-1","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":119,"freq":1,"inr":6137663},{"month":"Jul-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":513,"freq":34,"inr":26459001},{"month":"Jul-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":15,"freq":1,"inr":773655},{"month":"Jul-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":125,"freq":3,"inr":6447125},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":331,"freq":9,"inr":17071987},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":191,"freq":7,"inr":9851207},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":82,"freq":1,"inr":4229314},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":21,"freq":1,"inr":1083117},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":370,"freq":16,"inr":19083490},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":305,"freq":14,"inr":15730985},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":40,"freq":1,"inr":2063080},{"month":"Jul-25","eaf":"EAF-2","agency":"CSP_Mill","code":"Mill-Shutdown","isMgmt":false,"minutes":123,"freq":5,"inr":6343971},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":13,"freq":1,"inr":670501},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":18,"freq":3,"inr":928386},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":39,"freq":5,"inr":2011503},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":352,"freq":53,"inr":18155104},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":393,"freq":42,"inr":20269761},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":40,"freq":2,"inr":2063080},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-2","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":14,"freq":1,"inr":722078},{"month":"Jul-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":12,"freq":2,"inr":618924},{"month":"Jul-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":30,"freq":2,"inr":1547310},{"month":"Jul-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-RTD","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Secondary_bus_tube","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":33,"freq":2,"inr":1702041},{"month":"Jul-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-WCC","isMgmt":false,"minutes":264,"freq":3,"inr":13616328},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":4646,"freq":137,"inr":239626742},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":51,"freq":4,"inr":2630427},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":27,"freq":3,"inr":1392579},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":399,"freq":39,"inr":20579223},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Lime_Shortage","isMgmt":false,"minutes":178,"freq":13,"inr":9180706},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":139,"freq":16,"inr":7169203},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":85,"freq":1,"inr":4384045},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":8,"freq":2,"inr":412616},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":71,"freq":6,"inr":3661967},{"month":"Jul-25","eaf":"EAF-2","agency":"External","code":"Power_plant-MRSS_Breaker_trip","isMgmt":false,"minutes":6,"freq":1,"inr":309462},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":292,"freq":3,"inr":15060484},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":133,"freq":3,"inr":6859741},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":29,"freq":3,"inr":1495733},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":25,"freq":2,"inr":1289425},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":121,"freq":8,"inr":6240817},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":4,"freq":1,"inr":206308},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":13,"freq":1,"inr":670501},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":8,"freq":1,"inr":412616},{"month":"Jul-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":275,"freq":6,"inr":14183675},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":9,"freq":1,"inr":464193},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":43,"freq":4,"inr":2217811},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":300,"freq":43,"inr":15473100},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_StickerClean","isMgmt":false,"minutes":30,"freq":2,"inr":1547310},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":86,"freq":15,"inr":4435622},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":16,"freq":3,"inr":825232},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":129,"freq":10,"inr":6653433},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":33,"freq":1,"inr":1702041},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":18,"freq":2,"inr":928386},{"month":"Jul-25","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":6,"freq":1,"inr":309462},{"month":"Jul-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":91,"freq":1,"inr":4693507},{"month":"Jul-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":474,"freq":5,"inr":24447498},{"month":"Jul-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":49,"freq":2,"inr":2527273},{"month":"Jul-25","eaf":"EAF-2","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":20,"freq":2,"inr":1031540},{"month":"Jul-25","eaf":"EAF-2","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":14,"freq":2,"inr":722078},{"month":"Jul-25","eaf":"EAF-2","agency":"Quality_Lab","code":"Septro_breakdown","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":108,"freq":5,"inr":5570316},{"month":"Jul-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":92,"freq":7,"inr":4745084},{"month":"Jul-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":821,"freq":118,"inr":42344717},{"month":"Jul-25","eaf":"EAF-2","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":164,"freq":1,"inr":8458628},{"month":"Jul-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":251,"freq":16,"inr":12945827},{"month":"Jul-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":54,"freq":4,"inr":2785158},{"month":"Jul-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":22,"freq":2,"inr":1134694},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":253,"freq":11,"inr":13048981},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":383,"freq":6,"inr":19753991},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":75,"freq":2,"inr":3868275},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":647,"freq":10,"inr":33370319},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":316,"freq":10,"inr":16298332},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":20,"freq":1,"inr":1031540},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":30,"freq":1,"inr":1547310},{"month":"Jul-25","eaf":"EAF-3","agency":"CSP_Mill","code":"Mill-Shutdown","isMgmt":false,"minutes":371,"freq":1,"inr":19135067},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":50,"freq":6,"inr":2578850},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":18,"freq":2,"inr":928386},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":21,"freq":2,"inr":1083117},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":116,"freq":10,"inr":5982932},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":93,"freq":12,"inr":4796661},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":45,"freq":3,"inr":2320965},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-3","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":75,"freq":4,"inr":3868275},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":4,"freq":1,"inr":206308},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":23,"freq":2,"inr":1186271},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Inclinometer","isMgmt":false,"minutes":11,"freq":1,"inr":567347},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":22,"freq":3,"inr":1134694},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":23,"freq":4,"inr":1186271},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":33,"freq":4,"inr":1702041},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Tilting","isMgmt":false,"minutes":58,"freq":1,"inr":2991466},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"FTP,IDFAN-1/2/3","isMgmt":false,"minutes":8,"freq":1,"inr":412616},{"month":"Jul-25","eaf":"EAF-3","agency":"Electrical","code":"Ladle_Centering_Problem","isMgmt":false,"minutes":4,"freq":1,"inr":206308},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":50,"freq":3,"inr":2578850},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":6330,"freq":78,"inr":326482410},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":63,"freq":9,"inr":3249351},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Lime_Shortage","isMgmt":false,"minutes":246,"freq":13,"inr":12687942},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":204,"freq":21,"inr":10521708},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":6,"freq":1,"inr":309462},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":4,"freq":1,"inr":206308},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":43,"freq":3,"inr":2217811},{"month":"Jul-25","eaf":"EAF-3","agency":"External","code":"Power_plant-SVC_Trip_from_MRSS","isMgmt":false,"minutes":41,"freq":1,"inr":2114657},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":30,"freq":3,"inr":1547310},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":15,"freq":1,"inr":773655},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":23,"freq":1,"inr":1186271},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":64,"freq":10,"inr":3300928},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":18,"freq":3,"inr":928386},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":28,"freq":3,"inr":1444156},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"LRF-LTC","isMgmt":false,"minutes":122,"freq":3,"inr":6292394},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":11,"freq":1,"inr":567347},{"month":"Jul-25","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":334,"freq":9,"inr":17226718},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"Dephosporization","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":36,"freq":6,"inr":1856772},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":19,"freq":2,"inr":979963},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":41,"freq":6,"inr":2114657},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":338,"freq":43,"inr":17433026},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":48,"freq":7,"inr":2475696},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":172,"freq":8,"inr":8871244},{"month":"Jul-25","eaf":"EAF-3","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":3,"freq":1,"inr":154731},{"month":"Jul-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":542,"freq":3,"inr":27954734},{"month":"Jul-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":30,"freq":1,"inr":1547310},{"month":"Jul-25","eaf":"EAF-3","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample missing","isMgmt":false,"minutes":18,"freq":2,"inr":928386},{"month":"Jul-25","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":10,"freq":2,"inr":515770},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":67,"freq":2,"inr":3455659},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":169,"freq":9,"inr":8716513},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":183,"freq":11,"inr":9438591},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":799,"freq":128,"inr":41210023},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":6,"freq":1,"inr":309462},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":243,"freq":15,"inr":12533211},{"month":"Jul-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":27,"freq":3,"inr":1392579},{"month":"Jul-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":12,"freq":1,"inr":618924},{"month":"Jul-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":251,"freq":13,"inr":12945827},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":42,"freq":2,"inr":2166234},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":55,"freq":1,"inr":2836735},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":19,"freq":2,"inr":979963},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":549,"freq":16,"inr":28315773},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":456,"freq":21,"inr":23519112},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":78,"freq":2,"inr":4023006},{"month":"Jul-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":45,"freq":1,"inr":2320965},{"month":"Jul-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":56,"freq":6,"inr":2888312},{"month":"Jul-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":134,"freq":10,"inr":6911318},{"month":"Jul-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":37,"freq":3,"inr":1908349},{"month":"Jul-25","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":38,"freq":3,"inr":1959926},{"month":"Jul-25","eaf":"EAF-4","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":43,"freq":3,"inr":2217811},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":13,"freq":2,"inr":670501},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":217,"freq":10,"inr":11192209},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Hydraulic","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Inclinometer","isMgmt":false,"minutes":14,"freq":1,"inr":722078},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":21,"freq":3,"inr":1083117},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":34,"freq":4,"inr":1753618},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":4,"freq":1,"inr":206308},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Rotating chute","isMgmt":false,"minutes":70,"freq":1,"inr":3610390},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Secondary_bus_tube","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"LRF-Breakdown","isMgmt":false,"minutes":12,"freq":1,"inr":618924},{"month":"Jul-25","eaf":"EAF-4","agency":"Electrical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":2,"freq":1,"inr":103154},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":4680,"freq":99,"inr":241380360},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":14,"freq":1,"inr":722078},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":17,"freq":1,"inr":876809},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":270,"freq":21,"inr":13925790},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":160,"freq":4,"inr":8252320},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Lime_Shortage","isMgmt":false,"minutes":93,"freq":8,"inr":4796661},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":93,"freq":13,"inr":4796661},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":26,"freq":4,"inr":1341002},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"Oxygen_plant-Argon_Pressure_drop","isMgmt":false,"minutes":25,"freq":1,"inr":1289425},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":34,"freq":5,"inr":1753618},{"month":"Jul-25","eaf":"EAF-4","agency":"External","code":"Power_plant-130_MW_Generation_drop","isMgmt":false,"minutes":69,"freq":2,"inr":3558813},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":57,"freq":5,"inr":2939889},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":62,"freq":3,"inr":3197774},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":56,"freq":3,"inr":2888312},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":79,"freq":4,"inr":4074583},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":40,"freq":3,"inr":2063080},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":96,"freq":7,"inr":4951392},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":26,"freq":1,"inr":1341002},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":25,"freq":5,"inr":1289425},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":24,"freq":3,"inr":1237848},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":158,"freq":10,"inr":8149166},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":191,"freq":9,"inr":9851207},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":10,"freq":1,"inr":515770},{"month":"Jul-25","eaf":"EAF-4","agency":"Mechanical","code":"Unknown","isMgmt":false,"minutes":7,"freq":1,"inr":361039},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":36,"freq":3,"inr":1856772},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"EBT_FlapperClosing","isMgmt":false,"minutes":12,"freq":1,"inr":618924},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"EBT_HousingJam","isMgmt":false,"minutes":30,"freq":1,"inr":1547310},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"EBT_Puncture","isMgmt":false,"minutes":876,"freq":4,"inr":45181452},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":15,"freq":1,"inr":773655},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":300,"freq":43,"inr":15473100},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":66,"freq":10,"inr":3404082},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"Gunning","isMgmt":false,"minutes":6,"freq":1,"inr":309462},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":6,"freq":1,"inr":309462},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":5,"freq":1,"inr":257885},{"month":"Jul-25","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":339,"freq":16,"inr":17484603},{"month":"Jul-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":365,"freq":4,"inr":18825605},{"month":"Jul-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":30,"freq":1,"inr":1547310},{"month":"Jul-25","eaf":"EAF-4","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":33,"freq":5,"inr":1702041},{"month":"Jul-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":20,"freq":4,"inr":1031540},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":278,"freq":11,"inr":14338406},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":249,"freq":12,"inr":12842673},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":259,"freq":12,"inr":13358443},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":674,"freq":110,"inr":34762898},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":18,"freq":3,"inr":928386},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":52,"freq":10,"inr":2682004},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":408,"freq":27,"inr":21043416},{"month":"Jul-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":11,"freq":1,"inr":567347},{"month":"Jun-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":178,"freq":5,"inr":7030466},{"month":"Jun-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":218,"freq":15,"inr":8610346},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":654,"freq":20,"inr":25831038},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":147,"freq":9,"inr":5806059},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":52,"freq":4,"inr":2053844},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":273,"freq":11,"inr":10782681},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":103,"freq":5,"inr":4068191},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":182,"freq":3,"inr":7188454},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Mill","code":"DRIVE_FAULT","isMgmt":false,"minutes":89,"freq":2,"inr":3515233},{"month":"Jun-25","eaf":"EAF-1","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":89,"freq":4,"inr":3515233},{"month":"Jun-25","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":27,"freq":1,"inr":1066419},{"month":"Jun-25","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":56,"freq":3,"inr":2211832},{"month":"Jun-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":124,"freq":18,"inr":4897628},{"month":"Jun-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":45,"freq":6,"inr":1777365},{"month":"Jun-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":29,"freq":1,"inr":1145413},{"month":"Jun-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":30,"freq":3,"inr":1184910},{"month":"Jun-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-PLC","isMgmt":false,"minutes":18,"freq":1,"inr":710946},{"month":"Jun-25","eaf":"EAF-1","agency":"Electrical","code":"LRF-Breakdown","isMgmt":false,"minutes":5,"freq":1,"inr":197485},{"month":"Jun-25","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":36,"freq":4,"inr":1421892},{"month":"Jun-25","eaf":"EAF-1","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":137,"freq":18,"inr":5411089},{"month":"Jun-25","eaf":"EAF-1","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":948,"freq":25,"inr":37443156},{"month":"Jun-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":96,"freq":7,"inr":3791712},{"month":"Jun-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":374,"freq":46,"inr":14771878},{"month":"Jun-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":18,"freq":1,"inr":710946},{"month":"Jun-25","eaf":"EAF-1","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":45,"freq":3,"inr":1777365},{"month":"Jun-25","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":367,"freq":34,"inr":14495399},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":42,"freq":3,"inr":1658874},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":12,"freq":1,"inr":473964},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":4,"freq":1,"inr":157988},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":61,"freq":3,"inr":2409317},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":58,"freq":2,"inr":2290826},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":47,"freq":4,"inr":1856359},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":13,"freq":1,"inr":513461},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":174,"freq":4,"inr":6872478},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":5,"freq":1,"inr":197485},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":5,"freq":1,"inr":197485},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"Dephosporization","isMgmt":false,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":89,"freq":10,"inr":3515233},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":4,"freq":1,"inr":157988},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":380,"freq":45,"inr":15008860},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":104,"freq":14,"inr":4107688},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"Furnace_Inspection","isMgmt":false,"minutes":13,"freq":1,"inr":513461},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":41,"freq":6,"inr":1619377},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":24,"freq":2,"inr":947928},{"month":"Jun-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":30,"freq":5,"inr":1184910},{"month":"Jun-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":837,"freq":13,"inr":33058989},{"month":"Jun-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":567,"freq":4,"inr":22394799},{"month":"Jun-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":82,"freq":2,"inr":3238754},{"month":"Jun-25","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":23,"freq":4,"inr":908431},{"month":"Jun-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":137,"freq":6,"inr":5411089},{"month":"Jun-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":44,"freq":2,"inr":1737868},{"month":"Jun-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":647,"freq":104,"inr":25554559},{"month":"Jun-25","eaf":"EAF-1","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":261,"freq":1,"inr":10308717},{"month":"Jun-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":253,"freq":15,"inr":9992741},{"month":"Jun-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":45,"freq":2,"inr":1777365},{"month":"Jun-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":119,"freq":3,"inr":4700143},{"month":"Jun-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":210,"freq":13,"inr":8294370},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":1145,"freq":22,"inr":45224065},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":215,"freq":3,"inr":8491855},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":155,"freq":4,"inr":6122035},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":110,"freq":4,"inr":4344670},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":298,"freq":5,"inr":11770106},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":21,"freq":2,"inr":829437},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":379,"freq":3,"inr":14969363},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Mill","code":"DRIVE_FAULT","isMgmt":false,"minutes":68,"freq":2,"inr":2685796},{"month":"Jun-25","eaf":"EAF-2","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":204,"freq":3,"inr":8057388},{"month":"Jun-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":14,"freq":1,"inr":552958},{"month":"Jun-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":159,"freq":8,"inr":6280023},{"month":"Jun-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":62,"freq":10,"inr":2448814},{"month":"Jun-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":78,"freq":10,"inr":3080766},{"month":"Jun-25","eaf":"EAF-2","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":5,"freq":1,"inr":197485},{"month":"Jun-25","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":7,"freq":1,"inr":276479},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":9,"freq":1,"inr":355473},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Electrode_1/2/3","isMgmt":false,"minutes":75,"freq":3,"inr":2962275},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-HMT","isMgmt":false,"minutes":18,"freq":1,"inr":710946},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":7,"freq":1,"inr":276479},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Mast/Arm-1/2/3","isMgmt":false,"minutes":4,"freq":1,"inr":157988},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":84,"freq":3,"inr":3317748},{"month":"Jun-25","eaf":"EAF-2","agency":"Electrical","code":"LRF-Breakdown","isMgmt":false,"minutes":53,"freq":2,"inr":2093341},{"month":"Jun-25","eaf":"EAF-2","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":39,"freq":6,"inr":1540383},{"month":"Jun-25","eaf":"EAF-2","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":1114,"freq":18,"inr":43999658},{"month":"Jun-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":345,"freq":31,"inr":13626465},{"month":"Jun-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":193,"freq":18,"inr":7622921},{"month":"Jun-25","eaf":"EAF-2","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":15,"freq":1,"inr":592455},{"month":"Jun-25","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":515,"freq":42,"inr":20340955},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":80,"freq":3,"inr":3159760},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":76,"freq":7,"inr":3001772},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":41,"freq":2,"inr":1619377},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":110,"freq":4,"inr":4344670},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":9,"freq":1,"inr":355473},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":387,"freq":2,"inr":15285339},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":75,"freq":8,"inr":2962275},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"LRF-Breakdown","isMgmt":false,"minutes":75,"freq":5,"inr":2962275},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":194,"freq":35,"inr":7662418},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":391,"freq":5,"inr":15443327},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":44,"freq":3,"inr":1737868},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":7,"freq":1,"inr":276479},{"month":"Jun-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":698,"freq":17,"inr":27568906},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":4,"freq":1,"inr":157988},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":24,"freq":2,"inr":947928},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":67,"freq":8,"inr":2646299},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":3,"freq":1,"inr":118491},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":10,"freq":2,"inr":394970},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":254,"freq":39,"inr":10032238},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":38,"freq":6,"inr":1500886},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":45,"freq":3,"inr":1777365},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":5,"freq":1,"inr":197485},{"month":"Jun-25","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":12,"freq":2,"inr":473964},{"month":"Jun-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1145,"freq":10,"inr":45224065},{"month":"Jun-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":712,"freq":3,"inr":28121864},{"month":"Jun-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":60,"freq":2,"inr":2369820},{"month":"Jun-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Unknown","isMgmt":false,"minutes":140,"freq":1,"inr":5529580},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":121,"freq":5,"inr":4779137},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":54,"freq":4,"inr":2132838},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":493,"freq":71,"inr":19472021},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":24,"freq":6,"inr":947928},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":55,"freq":11,"inr":2172335},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":226,"freq":17,"inr":8926322},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":15,"freq":1,"inr":592455},{"month":"Jun-25","eaf":"EAF-2","agency":"Refractory","code":"Unknown","isMgmt":false,"minutes":5,"freq":1,"inr":197485},{"month":"Jun-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":72,"freq":7,"inr":2843784},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":623,"freq":18,"inr":24606631},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":466,"freq":13,"inr":18405602},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":129,"freq":7,"inr":5095113},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":199,"freq":9,"inr":7859903},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":115,"freq":7,"inr":4542155},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":22,"freq":2,"inr":868934},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":350,"freq":6,"inr":13823950},{"month":"Jun-25","eaf":"EAF-3","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":209,"freq":3,"inr":8254873},{"month":"Jun-25","eaf":"EAF-3","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":44,"freq":2,"inr":1737868},{"month":"Jun-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":95,"freq":8,"inr":3752215},{"month":"Jun-25","eaf":"EAF-3","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":21,"freq":4,"inr":829437},{"month":"Jun-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":62,"freq":7,"inr":2448814},{"month":"Jun-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":10,"freq":2,"inr":394970},{"month":"Jun-25","eaf":"EAF-3","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":4,"freq":1,"inr":157988},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":10,"freq":2,"inr":394970},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Mast/Arm-1/2/3","isMgmt":false,"minutes":14,"freq":2,"inr":552958},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-PLC","isMgmt":false,"minutes":22,"freq":3,"inr":868934},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":12,"freq":2,"inr":473964},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":3,"freq":1,"inr":118491},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Trafo","isMgmt":false,"minutes":61,"freq":1,"inr":2409317},{"month":"Jun-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-WCC","isMgmt":false,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-3","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":220,"freq":22,"inr":8689340},{"month":"Jun-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":92,"freq":9,"inr":3633724},{"month":"Jun-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":94,"freq":12,"inr":3712718},{"month":"Jun-25","eaf":"EAF-3","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":51,"freq":3,"inr":2014347},{"month":"Jun-25","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":368,"freq":40,"inr":14534896},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":93,"freq":3,"inr":3673221},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":80,"freq":1,"inr":3159760},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":53,"freq":4,"inr":2093341},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":170,"freq":10,"inr":6714490},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":26,"freq":3,"inr":1026922},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":6,"freq":1,"inr":236982},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":4,"freq":1,"inr":157988},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":20,"freq":1,"inr":789940},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":15,"freq":2,"inr":592455},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"LRF-Breakdown","isMgmt":false,"minutes":37,"freq":2,"inr":1461389},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":31,"freq":2,"inr":1224407},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":12,"freq":2,"inr":473964},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":13,"freq":1,"inr":513461},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":22,"freq":2,"inr":868934},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Unknown","isMgmt":false,"minutes":20,"freq":1,"inr":789940},{"month":"Jun-25","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":258,"freq":5,"inr":10190226},{"month":"Jun-25","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":10,"freq":1,"inr":394970},{"month":"Jun-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":116,"freq":15,"inr":4581652},{"month":"Jun-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":21,"freq":3,"inr":829437},{"month":"Jun-25","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":18,"freq":3,"inr":710946},{"month":"Jun-25","eaf":"EAF-3","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":15,"freq":1,"inr":592455},{"month":"Jun-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":230,"freq":2,"inr":9084310},{"month":"Jun-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":375,"freq":1,"inr":14811375},{"month":"Jun-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":35,"freq":1,"inr":1382395},{"month":"Jun-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":144,"freq":6,"inr":5687568},{"month":"Jun-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":25,"freq":1,"inr":987425},{"month":"Jun-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":123,"freq":21,"inr":4858131},{"month":"Jun-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":332,"freq":19,"inr":13113004},{"month":"Jun-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":49,"freq":1,"inr":1935353},{"month":"Jun-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":143,"freq":5,"inr":5648071},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":485,"freq":15,"inr":19156045},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":240,"freq":10,"inr":9479280},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":131,"freq":5,"inr":5174107},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":184,"freq":4,"inr":7267448},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":75,"freq":2,"inr":2962275},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":43,"freq":1,"inr":1698371},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":38,"freq":1,"inr":1500886},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":416,"freq":8,"inr":16430752},{"month":"Jun-25","eaf":"EAF-4","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":124,"freq":6,"inr":4897628},{"month":"Jun-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":156,"freq":6,"inr":6161532},{"month":"Jun-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":14,"freq":2,"inr":552958},{"month":"Jun-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":48,"freq":6,"inr":1895856},{"month":"Jun-25","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":6,"freq":1,"inr":236982},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-HMT","isMgmt":false,"minutes":7,"freq":1,"inr":276479},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":23,"freq":2,"inr":908431},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-PLC","isMgmt":false,"minutes":15,"freq":1,"inr":592455},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Pressure_switch","isMgmt":false,"minutes":13,"freq":1,"inr":513461},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":19,"freq":1,"inr":750443},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":8,"freq":1,"inr":315976},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Secondary","isMgmt":false,"minutes":824,"freq":2,"inr":32545528},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Trafo","isMgmt":false,"minutes":7,"freq":1,"inr":276479},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"LRF-Breakdown","isMgmt":false,"minutes":17,"freq":1,"inr":671449},{"month":"Jun-25","eaf":"EAF-4","agency":"Electrical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":148,"freq":2,"inr":5845556},{"month":"Jun-25","eaf":"EAF-4","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":327,"freq":14,"inr":12915519},{"month":"Jun-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":28,"freq":4,"inr":1105916},{"month":"Jun-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":60,"freq":4,"inr":2369820},{"month":"Jun-25","eaf":"EAF-4","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":56,"freq":4,"inr":2211832},{"month":"Jun-25","eaf":"EAF-4","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":279,"freq":32,"inr":11019663},{"month":"Jun-25","eaf":"EAF-4","agency":"External","code":"Power_plant-SVC_Trip_from_MRSS","isMgmt":false,"minutes":152,"freq":1,"inr":6003544},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":143,"freq":7,"inr":5648071},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":43,"freq":4,"inr":1698371},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":49,"freq":4,"inr":1935353},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":21,"freq":3,"inr":829437},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":35,"freq":4,"inr":1382395},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":26,"freq":2,"inr":1026922},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":4,"freq":1,"inr":157988},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"LRF-Breakdown","isMgmt":false,"minutes":128,"freq":3,"inr":5055616},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":76,"freq":7,"inr":3001772},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":77,"freq":16,"inr":3041269},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":5,"freq":1,"inr":197485},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Unknown","isMgmt":false,"minutes":10,"freq":2,"inr":394970},{"month":"Jun-25","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":260,"freq":8,"inr":10269220},{"month":"Jun-25","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":9,"freq":1,"inr":355473},{"month":"Jun-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":125,"freq":17,"inr":4937125},{"month":"Jun-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":45,"freq":5,"inr":1777365},{"month":"Jun-25","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":67,"freq":4,"inr":2646299},{"month":"Jun-25","eaf":"EAF-4","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":120,"freq":2,"inr":4739640},{"month":"Jun-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":710,"freq":3,"inr":28042870},{"month":"Jun-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":395,"freq":2,"inr":15601315},{"month":"Jun-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":70,"freq":2,"inr":2764790},{"month":"Jun-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":14,"freq":2,"inr":552958},{"month":"Jun-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":12,"freq":1,"inr":473964},{"month":"Jun-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":84,"freq":4,"inr":3317748},{"month":"Jun-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":20,"freq":1,"inr":789940},{"month":"Jun-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":148,"freq":23,"inr":5845556},{"month":"Jun-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":9,"freq":1,"inr":355473},{"month":"Jun-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":29,"freq":2,"inr":1145413},{"month":"Jun-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":173,"freq":12,"inr":6832981},{"month":"Mar-26","eaf":"EAF-1","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":210,"freq":5,"inr":11105010},{"month":"Mar-26","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":45,"freq":2,"inr":2379645},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":13,"freq":1,"inr":687453},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":160,"freq":5,"inr":8460960},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":53,"freq":3,"inr":2802693},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":30,"freq":1,"inr":1586430},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":309,"freq":6,"inr":16340229},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":48,"freq":5,"inr":2538288},{"month":"Mar-26","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":233,"freq":14,"inr":12321273},{"month":"Mar-26","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":16,"freq":2,"inr":846096},{"month":"Mar-26","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":67,"freq":9,"inr":3543027},{"month":"Mar-26","eaf":"EAF-1","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":97,"freq":6,"inr":5129457},{"month":"Mar-26","eaf":"EAF-1","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":10,"freq":1,"inr":528810},{"month":"Mar-26","eaf":"EAF-1","agency":"Crane","code":"Hotmetal_DSL","isMgmt":false,"minutes":145,"freq":5,"inr":7667745},{"month":"Mar-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-1/2_Oxy_KT","isMgmt":false,"minutes":27,"freq":2,"inr":1427787},{"month":"Mar-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":9,"freq":2,"inr":475929},{"month":"Mar-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":10,"freq":2,"inr":528810},{"month":"Mar-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Hydraulic","isMgmt":false,"minutes":5,"freq":1,"inr":264405},{"month":"Mar-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":27,"freq":4,"inr":1427787},{"month":"Mar-26","eaf":"EAF-1","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":82,"freq":5,"inr":4336242},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":1003,"freq":94,"inr":53039643},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":48,"freq":4,"inr":2538288},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":33,"freq":2,"inr":1745073},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":158,"freq":19,"inr":8355198},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":50,"freq":5,"inr":2644050},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":340,"freq":50,"inr":17979540},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":15,"freq":1,"inr":793215},{"month":"Mar-26","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":19,"freq":3,"inr":1004739},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":569,"freq":3,"inr":30089289},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":51,"freq":2,"inr":2696931},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"EAF-Hydraulic","isMgmt":false,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":29,"freq":2,"inr":1533549},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":30,"freq":4,"inr":1586430},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":57,"freq":10,"inr":3014217},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":19,"freq":1,"inr":1004739},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":65,"freq":5,"inr":3437265},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":47,"freq":2,"inr":2485407},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":401,"freq":7,"inr":21205281},{"month":"Mar-26","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":918,"freq":15,"inr":48544758},{"month":"Mar-26","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":75,"freq":9,"inr":3966075},{"month":"Mar-26","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":263,"freq":35,"inr":13907703},{"month":"Mar-26","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":65,"freq":10,"inr":3437265},{"month":"Mar-26","eaf":"EAF-1","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":5,"freq":1,"inr":264405},{"month":"Mar-26","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":74,"freq":7,"inr":3913194},{"month":"Mar-26","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":90,"freq":1,"inr":4759290},{"month":"Mar-26","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":711,"freq":3,"inr":37598391},{"month":"Mar-26","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":612,"freq":5,"inr":32363172},{"month":"Mar-26","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":83,"freq":2,"inr":4389123},{"month":"Mar-26","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":15,"freq":2,"inr":793215},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":8,"freq":1,"inr":423048},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":137,"freq":8,"inr":7244697},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":47,"freq":3,"inr":2485407},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":955,"freq":177,"inr":50501355},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":470,"freq":4,"inr":24854070},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":10,"freq":1,"inr":528810},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":237,"freq":17,"inr":12532797},{"month":"Mar-26","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":4,"freq":1,"inr":211524},{"month":"Mar-26","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":16,"freq":2,"inr":846096},{"month":"Mar-26","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":8,"freq":1,"inr":423048},{"month":"Mar-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":47,"freq":3,"inr":2485407},{"month":"Mar-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":46,"freq":2,"inr":2432526},{"month":"Mar-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":376,"freq":10,"inr":19883256},{"month":"Mar-26","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":130,"freq":6,"inr":6874530},{"month":"Mar-26","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":211,"freq":12,"inr":11157891},{"month":"Mar-26","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":81,"freq":8,"inr":4283361},{"month":"Mar-26","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":212,"freq":23,"inr":11210772},{"month":"Mar-26","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":20,"freq":1,"inr":1057620},{"month":"Mar-26","eaf":"EAF-2","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":9,"freq":1,"inr":475929},{"month":"Mar-26","eaf":"EAF-2","agency":"Crane","code":"Hotmetal_DSL","isMgmt":false,"minutes":84,"freq":7,"inr":4442004},{"month":"Mar-26","eaf":"EAF-2","agency":"Crane","code":"LRF_DSL","isMgmt":false,"minutes":162,"freq":2,"inr":8566722},{"month":"Mar-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":5,"freq":1,"inr":264405},{"month":"Mar-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":15,"freq":1,"inr":793215},{"month":"Mar-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":5,"freq":1,"inr":264405},{"month":"Mar-26","eaf":"EAF-2","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":10,"freq":2,"inr":528810},{"month":"Mar-26","eaf":"EAF-2","agency":"Electrical","code":"FTP,IDFAN-1/2/3","isMgmt":false,"minutes":26,"freq":1,"inr":1374906},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":15,"freq":2,"inr":793215},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":46,"freq":3,"inr":2432526},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":1633,"freq":177,"inr":86354673},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":17,"freq":2,"inr":898977},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":17,"freq":1,"inr":898977},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":68,"freq":8,"inr":3595908},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":18,"freq":1,"inr":951858},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":430,"freq":60,"inr":22738830},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":9,"freq":1,"inr":475929},{"month":"Mar-26","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":14,"freq":2,"inr":740334},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":142,"freq":3,"inr":7509102},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":34,"freq":3,"inr":1797954},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":88,"freq":2,"inr":4653528},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":177,"freq":3,"inr":9359937},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":145,"freq":3,"inr":7667745},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":154,"freq":17,"inr":8143674},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":17,"freq":4,"inr":898977},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":56,"freq":6,"inr":2961336},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":48,"freq":9,"inr":2538288},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":8,"freq":1,"inr":423048},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":39,"freq":3,"inr":2062359},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":191,"freq":9,"inr":10100271},{"month":"Mar-26","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":1350,"freq":48,"inr":71389350},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Chute_Jam","isMgmt":false,"minutes":17,"freq":1,"inr":898977},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Decarburization","isMgmt":false,"minutes":13,"freq":2,"inr":687453},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":25,"freq":3,"inr":1322025},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":364,"freq":48,"inr":19248684},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":45,"freq":7,"inr":2379645},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":9,"freq":1,"inr":475929},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":16,"freq":2,"inr":846096},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":50,"freq":3,"inr":2644050},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":13,"freq":1,"inr":687453},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":72,"freq":3,"inr":3807432},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Slagpit_Cleaning","isMgmt":true,"minutes":10,"freq":1,"inr":528810},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Tapping_TrackJam","isMgmt":false,"minutes":8,"freq":1,"inr":423048},{"month":"Mar-26","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":5,"freq":1,"inr":264405},{"month":"Mar-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":90,"freq":1,"inr":4759290},{"month":"Mar-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1713,"freq":4,"inr":90585153},{"month":"Mar-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":623,"freq":4,"inr":32944863},{"month":"Mar-26","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":40,"freq":1,"inr":2115240},{"month":"Mar-26","eaf":"EAF-2","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":8,"freq":1,"inr":423048},{"month":"Mar-26","eaf":"EAF-2","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":72,"freq":6,"inr":3807432},{"month":"Mar-26","eaf":"EAF-2","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":107,"freq":8,"inr":5658267},{"month":"Mar-26","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":222,"freq":11,"inr":11739582},{"month":"Mar-26","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":164,"freq":6,"inr":8672484},{"month":"Mar-26","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":597,"freq":109,"inr":31569957},{"month":"Mar-26","eaf":"EAF-2","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":10,"freq":1,"inr":528810},{"month":"Mar-26","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":199,"freq":17,"inr":10523319},{"month":"Mar-26","eaf":"EAF-3","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":28,"freq":2,"inr":1480668},{"month":"Mar-26","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":14,"freq":3,"inr":740334},{"month":"Mar-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":86,"freq":1,"inr":4547766},{"month":"Mar-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":84,"freq":8,"inr":4442004},{"month":"Mar-26","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":124,"freq":7,"inr":6557244},{"month":"Mar-26","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":288,"freq":6,"inr":15229728},{"month":"Mar-26","eaf":"EAF-3","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":110,"freq":1,"inr":5816910},{"month":"Mar-26","eaf":"EAF-3","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":21,"freq":3,"inr":1110501},{"month":"Mar-26","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":59,"freq":6,"inr":3119979},{"month":"Mar-26","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":48,"freq":5,"inr":2538288},{"month":"Mar-26","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":8,"freq":1,"inr":423048},{"month":"Mar-26","eaf":"EAF-3","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":59,"freq":3,"inr":3119979},{"month":"Mar-26","eaf":"EAF-3","agency":"Crane","code":"Hotmetal_DSL","isMgmt":false,"minutes":161,"freq":2,"inr":8513841},{"month":"Mar-26","eaf":"EAF-3","agency":"Crane","code":"LRF_DSL","isMgmt":false,"minutes":67,"freq":3,"inr":3543027},{"month":"Mar-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":95,"freq":2,"inr":5023695},{"month":"Mar-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":5,"freq":1,"inr":264405},{"month":"Mar-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":13,"freq":1,"inr":687453},{"month":"Mar-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Flow switch","isMgmt":false,"minutes":5,"freq":1,"inr":264405},{"month":"Mar-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Hydraulic","isMgmt":false,"minutes":69,"freq":7,"inr":3648789},{"month":"Mar-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":4,"freq":1,"inr":211524},{"month":"Mar-26","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":30,"freq":3,"inr":1586430},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":11,"freq":2,"inr":581691},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":20,"freq":2,"inr":1057620},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":904,"freq":101,"inr":47804424},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"Chiller Plant","isMgmt":false,"minutes":60,"freq":1,"inr":3172860},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":72,"freq":3,"inr":3807432},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":25,"freq":3,"inr":1322025},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":60,"freq":2,"inr":3172860},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":581,"freq":60,"inr":30723861},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":12,"freq":1,"inr":634572},{"month":"Mar-26","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":16,"freq":3,"inr":846096},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":15,"freq":2,"inr":793215},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":18,"freq":1,"inr":951858},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":5,"freq":1,"inr":264405},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"EAF-Bumper","isMgmt":false,"minutes":28,"freq":1,"inr":1480668},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":89,"freq":6,"inr":4706409},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":20,"freq":1,"inr":1057620},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":139,"freq":13,"inr":7350459},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":13,"freq":2,"inr":687453},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":1662,"freq":153,"inr":87888222},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":63,"freq":3,"inr":3331503},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":67,"freq":7,"inr":3543027},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":137,"freq":5,"inr":7244697},{"month":"Mar-26","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":242,"freq":12,"inr":12797202},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":25,"freq":3,"inr":1322025},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":22,"freq":1,"inr":1163382},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":23,"freq":3,"inr":1216263},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":467,"freq":60,"inr":24695427},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":74,"freq":12,"inr":3913194},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":22,"freq":5,"inr":1163382},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":84,"freq":8,"inr":4442004},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":30,"freq":2,"inr":1586430},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":19,"freq":2,"inr":1004739},{"month":"Mar-26","eaf":"EAF-3","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":13,"freq":1,"inr":687453},{"month":"Mar-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":791,"freq":5,"inr":41828871},{"month":"Mar-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":692,"freq":4,"inr":36593652},{"month":"Mar-26","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":30,"freq":1,"inr":1586430},{"month":"Mar-26","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":18,"freq":3,"inr":951858},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":31,"freq":2,"inr":1639311},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":65,"freq":2,"inr":3437265},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":157,"freq":9,"inr":8302317},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":83,"freq":5,"inr":4389123},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":76,"freq":15,"inr":4018956},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":12,"freq":1,"inr":634572},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":165,"freq":17,"inr":8725365},{"month":"Mar-26","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-4","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":29,"freq":1,"inr":1533549},{"month":"Mar-26","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":97,"freq":4,"inr":5129457},{"month":"Mar-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":169,"freq":6,"inr":8936889},{"month":"Mar-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":153,"freq":3,"inr":8090793},{"month":"Mar-26","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":159,"freq":8,"inr":8408079},{"month":"Mar-26","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":244,"freq":12,"inr":12902964},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":9,"freq":1,"inr":475929},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":33,"freq":3,"inr":1745073},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":12,"freq":2,"inr":634572},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":69,"freq":6,"inr":3648789},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":158,"freq":14,"inr":8355198},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":15,"freq":3,"inr":793215},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":15,"freq":1,"inr":793215},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"Hotmetal_DSL","isMgmt":false,"minutes":131,"freq":2,"inr":6927411},{"month":"Mar-26","eaf":"EAF-4","agency":"Crane","code":"LRF_DSL","isMgmt":false,"minutes":48,"freq":1,"inr":2538288},{"month":"Mar-26","eaf":"EAF-4","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":70,"freq":1,"inr":3701670},{"month":"Mar-26","eaf":"EAF-4","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":19,"freq":2,"inr":1004739},{"month":"Mar-26","eaf":"EAF-4","agency":"Electrical","code":"LRF-Mech","isMgmt":false,"minutes":20,"freq":1,"inr":1057620},{"month":"Mar-26","eaf":"EAF-4","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":21,"freq":3,"inr":1110501},{"month":"Mar-26","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":1190,"freq":133,"inr":62928390},{"month":"Mar-26","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-4","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":113,"freq":7,"inr":5975553},{"month":"Mar-26","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":82,"freq":7,"inr":4336242},{"month":"Mar-26","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":527,"freq":55,"inr":27868287},{"month":"Mar-26","eaf":"EAF-4","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":47,"freq":5,"inr":2485407},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":49,"freq":2,"inr":2591169},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":158,"freq":11,"inr":8355198},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":33,"freq":5,"inr":1745073},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":8,"freq":1,"inr":423048},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":199,"freq":8,"inr":10523319},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":27,"freq":1,"inr":1427787},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":130,"freq":8,"inr":6874530},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":10,"freq":1,"inr":528810},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":95,"freq":5,"inr":5023695},{"month":"Mar-26","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":264,"freq":7,"inr":13960584},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":24,"freq":4,"inr":1269144},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":19,"freq":1,"inr":1004739},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":13,"freq":1,"inr":687453},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":517,"freq":64,"inr":27339477},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":105,"freq":17,"inr":5552505},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":22,"freq":5,"inr":1163382},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":76,"freq":11,"inr":4018956},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":61,"freq":3,"inr":3225741},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":19,"freq":3,"inr":1004739},{"month":"Mar-26","eaf":"EAF-4","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":42,"freq":3,"inr":2221002},{"month":"Mar-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":180,"freq":2,"inr":9518580},{"month":"Mar-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":574,"freq":3,"inr":30353694},{"month":"Mar-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":307,"freq":1,"inr":16234467},{"month":"Mar-26","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":32,"freq":2,"inr":1692192},{"month":"Mar-26","eaf":"EAF-4","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":6,"freq":1,"inr":317286},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":37,"freq":4,"inr":1956597},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":37,"freq":5,"inr":1956597},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":188,"freq":9,"inr":9941628},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":109,"freq":5,"inr":5764029},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":123,"freq":21,"inr":6504363},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":10,"freq":1,"inr":528810},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":10,"freq":1,"inr":528810},{"month":"Mar-26","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":232,"freq":13,"inr":12268392},{"month":"May-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":49,"freq":3,"inr":2341906},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":40,"freq":3,"inr":1911760},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":83,"freq":2,"inr":3966902},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":15,"freq":1,"inr":716910},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":92,"freq":6,"inr":4397048},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":106,"freq":4,"inr":5066164},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Mill","code":"HYDRAULIC_LEAKAGE_IN_MILL","isMgmt":false,"minutes":69,"freq":2,"inr":3297786},{"month":"May-25","eaf":"EAF-1","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":9,"freq":2,"inr":430146},{"month":"May-25","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":31,"freq":3,"inr":1481614},{"month":"May-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":106,"freq":10,"inr":5066164},{"month":"May-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":127,"freq":16,"inr":6069838},{"month":"May-25","eaf":"EAF-1","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":8,"freq":1,"inr":382352},{"month":"May-25","eaf":"EAF-1","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":17,"freq":1,"inr":812498},{"month":"May-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":18,"freq":2,"inr":860292},{"month":"May-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Electrode_1/2/3","isMgmt":false,"minutes":17,"freq":2,"inr":812498},{"month":"May-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-HMT","isMgmt":false,"minutes":9,"freq":1,"inr":430146},{"month":"May-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":71,"freq":4,"inr":3393374},{"month":"May-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":5,"freq":1,"inr":238970},{"month":"May-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":14,"freq":2,"inr":669116},{"month":"May-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Rotating chute","isMgmt":false,"minutes":7,"freq":1,"inr":334558},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":8,"freq":2,"inr":382352},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":32,"freq":1,"inr":1529408},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":25,"freq":2,"inr":1194850},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":20,"freq":3,"inr":955880},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":3157,"freq":193,"inr":150885658},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":7,"freq":1,"inr":334558},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":52,"freq":9,"inr":2485288},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":26,"freq":2,"inr":1242644},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":21,"freq":3,"inr":1003674},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"Power_plant-MRSS_Breaker_trip","isMgmt":false,"minutes":88,"freq":3,"inr":4205872},{"month":"May-25","eaf":"EAF-1","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":75,"freq":1,"inr":3584550},{"month":"May-25","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":25,"freq":1,"inr":1194850},{"month":"May-25","eaf":"EAF-1","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":10,"freq":1,"inr":477940},{"month":"May-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":4,"freq":1,"inr":191176},{"month":"May-25","eaf":"EAF-1","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":15,"freq":1,"inr":716910},{"month":"May-25","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":126,"freq":1,"inr":6022044},{"month":"May-25","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":34,"freq":2,"inr":1624996},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":7,"freq":1,"inr":334558},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":52,"freq":6,"inr":2485288},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":6,"freq":1,"inr":286764},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":7,"freq":1,"inr":334558},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":330,"freq":44,"inr":15772020},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":63,"freq":11,"inr":3011022},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":20,"freq":5,"inr":955880},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":84,"freq":4,"inr":4014696},{"month":"May-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":24,"freq":7,"inr":1147056},{"month":"May-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1439,"freq":10,"inr":68775566},{"month":"May-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":360,"freq":3,"inr":17205840},{"month":"May-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":100,"freq":2,"inr":4779400},{"month":"May-25","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":6,"freq":1,"inr":286764},{"month":"May-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":116,"freq":5,"inr":5544104},{"month":"May-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":70,"freq":4,"inr":3345580},{"month":"May-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":279,"freq":67,"inr":13334526},{"month":"May-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":292,"freq":25,"inr":13955848},{"month":"May-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":38,"freq":3,"inr":1816172},{"month":"May-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":28,"freq":2,"inr":1338232},{"month":"May-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":136,"freq":8,"inr":6499984},{"month":"May-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":19,"freq":1,"inr":908086},{"month":"May-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":94,"freq":5,"inr":4492636},{"month":"May-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":153,"freq":4,"inr":7312482},{"month":"May-25","eaf":"EAF-2","agency":"CSP_Mill","code":"DRIVE_FAULT_IN_COILER","isMgmt":false,"minutes":25,"freq":3,"inr":1194850},{"month":"May-25","eaf":"EAF-2","agency":"CSP_Mill","code":"HYDRAULIC_LEAKAGE_IN_MILL","isMgmt":false,"minutes":153,"freq":5,"inr":7312482},{"month":"May-25","eaf":"EAF-2","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":13,"freq":1,"inr":621322},{"month":"May-25","eaf":"EAF-2","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":8,"freq":1,"inr":382352},{"month":"May-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":193,"freq":36,"inr":9224242},{"month":"May-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":115,"freq":11,"inr":5496310},{"month":"May-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":76,"freq":7,"inr":3632344},{"month":"May-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":191,"freq":31,"inr":9128654},{"month":"May-25","eaf":"EAF-2","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":3,"freq":1,"inr":143382},{"month":"May-25","eaf":"EAF-2","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":4,"freq":1,"inr":191176},{"month":"May-25","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":16,"freq":1,"inr":764704},{"month":"May-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":115,"freq":1,"inr":5496310},{"month":"May-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":485,"freq":2,"inr":23180090},{"month":"May-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":2,"freq":1,"inr":95588},{"month":"May-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":5,"freq":1,"inr":238970},{"month":"May-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-PLC","isMgmt":false,"minutes":6,"freq":1,"inr":286764},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":94,"freq":2,"inr":4492636},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":16,"freq":2,"inr":764704},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":8491,"freq":103,"inr":405818854},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":31,"freq":2,"inr":1481614},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":33,"freq":5,"inr":1577202},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":8,"freq":2,"inr":382352},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":17,"freq":3,"inr":812498},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":32,"freq":3,"inr":1529408},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":29,"freq":1,"inr":1386026},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"Power_plant-MRSS_Breaker_trip","isMgmt":false,"minutes":44,"freq":2,"inr":2102936},{"month":"May-25","eaf":"EAF-2","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":122,"freq":2,"inr":5830868},{"month":"May-25","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":717,"freq":5,"inr":34268298},{"month":"May-25","eaf":"EAF-2","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":235,"freq":8,"inr":11231590},{"month":"May-25","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":72,"freq":3,"inr":3441168},{"month":"May-25","eaf":"EAF-2","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":30,"freq":3,"inr":1433820},{"month":"May-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":61,"freq":4,"inr":2915434},{"month":"May-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":17,"freq":1,"inr":812498},{"month":"May-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":89,"freq":2,"inr":4253666},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":13,"freq":2,"inr":621322},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":37,"freq":4,"inr":1768378},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":24,"freq":2,"inr":1147056},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Breakage","isMgmt":false,"minutes":10,"freq":1,"inr":477940},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":271,"freq":37,"inr":12952174},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":59,"freq":9,"inr":2819846},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":27,"freq":4,"inr":1290438},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":10,"freq":1,"inr":477940},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":53,"freq":4,"inr":2533082},{"month":"May-25","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":6,"freq":2,"inr":286764},{"month":"May-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1538,"freq":5,"inr":73507172},{"month":"May-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":569,"freq":3,"inr":27194786},{"month":"May-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":90,"freq":2,"inr":4301460},{"month":"May-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":104,"freq":4,"inr":4970576},{"month":"May-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":102,"freq":7,"inr":4874988},{"month":"May-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":309,"freq":60,"inr":14768346},{"month":"May-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":175,"freq":13,"inr":8363950},{"month":"May-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":7,"freq":1,"inr":334558},{"month":"May-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":31,"freq":2,"inr":1481614},{"month":"May-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":242,"freq":10,"inr":11566148},{"month":"May-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":85,"freq":4,"inr":4062490},{"month":"May-25","eaf":"EAF-3","agency":"CSP_Mill","code":"DRIVE_FAULT_IN_COILER","isMgmt":false,"minutes":8,"freq":1,"inr":382352},{"month":"May-25","eaf":"EAF-3","agency":"CSP_Mill","code":"HYDRAULIC_LEAKAGE_IN_MILL","isMgmt":false,"minutes":69,"freq":2,"inr":3297786},{"month":"May-25","eaf":"EAF-3","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":27,"freq":5,"inr":1290438},{"month":"May-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":146,"freq":10,"inr":6977924},{"month":"May-25","eaf":"EAF-3","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":8,"freq":1,"inr":382352},{"month":"May-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":111,"freq":11,"inr":5305134},{"month":"May-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":29,"freq":2,"inr":1386026},{"month":"May-25","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":14,"freq":1,"inr":669116},{"month":"May-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-FIT","isMgmt":false,"minutes":10,"freq":1,"inr":477940},{"month":"May-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":16,"freq":1,"inr":764704},{"month":"May-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":25,"freq":2,"inr":1194850},{"month":"May-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-WCC","isMgmt":false,"minutes":20,"freq":1,"inr":955880},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":66,"freq":1,"inr":3154404},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":5,"freq":1,"inr":238970},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":2302,"freq":115,"inr":110021788},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":26,"freq":2,"inr":1242644},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Lime_Shortage","isMgmt":false,"minutes":5,"freq":1,"inr":238970},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":9,"freq":1,"inr":430146},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":21,"freq":4,"inr":1003674},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":187,"freq":5,"inr":8937478},{"month":"May-25","eaf":"EAF-3","agency":"External","code":"Pre_mature_failure","isMgmt":false,"minutes":77,"freq":2,"inr":3680138},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":431,"freq":59,"inr":20599214},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":5,"freq":1,"inr":238970},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":49,"freq":6,"inr":2341906},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":8,"freq":1,"inr":382352},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":15,"freq":1,"inr":716910},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":31,"freq":2,"inr":1481614},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":7,"freq":1,"inr":334558},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":5,"freq":1,"inr":238970},{"month":"May-25","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":90,"freq":6,"inr":4301460},{"month":"May-25","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":21,"freq":3,"inr":1003674},{"month":"May-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Breakage","isMgmt":false,"minutes":19,"freq":1,"inr":908086},{"month":"May-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":149,"freq":22,"inr":7121306},{"month":"May-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":45,"freq":7,"inr":2150730},{"month":"May-25","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":20,"freq":1,"inr":955880},{"month":"May-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":90,"freq":1,"inr":4301460},{"month":"May-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":7163,"freq":17,"inr":342348422},{"month":"May-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":195,"freq":1,"inr":9319830},{"month":"May-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":30,"freq":1,"inr":1433820},{"month":"May-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":10,"freq":1,"inr":477940},{"month":"May-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":104,"freq":6,"inr":4970576},{"month":"May-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":28,"freq":2,"inr":1338232},{"month":"May-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":141,"freq":30,"inr":6738954},{"month":"May-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":113,"freq":9,"inr":5400722},{"month":"May-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":47,"freq":5,"inr":2246318},{"month":"May-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":10,"freq":1,"inr":477940},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":46,"freq":1,"inr":2198524},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":74,"freq":3,"inr":3536756},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":21,"freq":1,"inr":1003674},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":289,"freq":13,"inr":13812466},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":11,"freq":1,"inr":525734},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":43,"freq":1,"inr":2055142},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Mill","code":"DRIVE_FAULT_IN_COILER","isMgmt":false,"minutes":106,"freq":1,"inr":5066164},{"month":"May-25","eaf":"EAF-4","agency":"CSP_Mill","code":"HYDRAULIC_LEAKAGE_IN_MILL","isMgmt":false,"minutes":72,"freq":2,"inr":3441168},{"month":"May-25","eaf":"EAF-4","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":19,"freq":2,"inr":908086},{"month":"May-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":87,"freq":4,"inr":4158078},{"month":"May-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":67,"freq":8,"inr":3202198},{"month":"May-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":30,"freq":4,"inr":1433820},{"month":"May-25","eaf":"EAF-4","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":15,"freq":1,"inr":716910},{"month":"May-25","eaf":"EAF-4","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":21,"freq":2,"inr":1003674},{"month":"May-25","eaf":"EAF-4","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":3,"freq":1,"inr":143382},{"month":"May-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-3/4 Oxy KT","isMgmt":false,"minutes":9,"freq":1,"inr":430146},{"month":"May-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":6,"freq":2,"inr":286764},{"month":"May-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":24,"freq":3,"inr":1147056},{"month":"May-25","eaf":"EAF-4","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":37,"freq":2,"inr":1768378},{"month":"May-25","eaf":"EAF-4","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":21,"freq":2,"inr":1003674},{"month":"May-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":2368,"freq":105,"inr":113176192},{"month":"May-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":72,"freq":3,"inr":3441168},{"month":"May-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":29,"freq":2,"inr":1386026},{"month":"May-25","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":5,"freq":1,"inr":238970},{"month":"May-25","eaf":"EAF-4","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":179,"freq":3,"inr":8555126},{"month":"May-25","eaf":"EAF-4","agency":"External","code":"Slagpit_Cleaning","isMgmt":true,"minutes":20,"freq":1,"inr":955880},{"month":"May-25","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":92,"freq":6,"inr":4397048},{"month":"May-25","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":89,"freq":2,"inr":4253666},{"month":"May-25","eaf":"EAF-4","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":52,"freq":3,"inr":2485288},{"month":"May-25","eaf":"EAF-4","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":183,"freq":27,"inr":8746302},{"month":"May-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":31,"freq":8,"inr":1481614},{"month":"May-25","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":121,"freq":6,"inr":5783074},{"month":"May-25","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":1584,"freq":16,"inr":75705696},{"month":"May-25","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":22,"freq":3,"inr":1051468},{"month":"May-25","eaf":"EAF-4","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":10,"freq":1,"inr":477940},{"month":"May-25","eaf":"EAF-4","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":5,"freq":1,"inr":238970},{"month":"May-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":209,"freq":29,"inr":9988946},{"month":"May-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":18,"freq":4,"inr":860292},{"month":"May-25","eaf":"EAF-4","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":8,"freq":1,"inr":382352},{"month":"May-25","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":28,"freq":2,"inr":1338232},{"month":"May-25","eaf":"EAF-4","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":200,"freq":1,"inr":9558800},{"month":"May-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":301,"freq":2,"inr":14385994},{"month":"May-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":7045,"freq":16,"inr":336708730},{"month":"May-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":226,"freq":1,"inr":10801444},{"month":"May-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":57,"freq":2,"inr":2724258},{"month":"May-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":4,"freq":1,"inr":191176},{"month":"May-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":17,"freq":1,"inr":812498},{"month":"May-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":56,"freq":3,"inr":2676464},{"month":"May-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":93,"freq":5,"inr":4444842},{"month":"May-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":219,"freq":42,"inr":10466886},{"month":"May-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":133,"freq":13,"inr":6356602},{"month":"May-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":11,"freq":2,"inr":525734},{"month":"Nov-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":58,"freq":2,"inr":3018668},{"month":"Nov-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":61,"freq":9,"inr":3174806},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":165,"freq":10,"inr":8587590},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":122,"freq":1,"inr":6349612},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":36,"freq":2,"inr":1873656},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":87,"freq":1,"inr":4528002},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":196,"freq":9,"inr":10201016},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":63,"freq":4,"inr":3278898},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Segment2&3_change","isMgmt":false,"minutes":26,"freq":2,"inr":1353196},{"month":"Nov-25","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":92,"freq":4,"inr":4788232},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":124,"freq":13,"inr":6453704},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":276,"freq":47,"inr":14364696},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":277,"freq":34,"inr":14416742},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":5,"freq":1,"inr":260230},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":12,"freq":1,"inr":624552},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":28,"freq":2,"inr":1457288},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":5,"freq":1,"inr":260230},{"month":"Nov-25","eaf":"EAF-1","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":25,"freq":2,"inr":1301150},{"month":"Nov-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":5,"freq":1,"inr":260230},{"month":"Nov-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":27,"freq":4,"inr":1405242},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":13,"freq":3,"inr":676598},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":8,"freq":2,"inr":416368},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":115,"freq":12,"inr":5985290},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":40,"freq":1,"inr":2081840},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":213,"freq":34,"inr":11085798},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"Monthly_Shutdown","isMgmt":false,"minutes":509,"freq":2,"inr":26491414},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":66,"freq":12,"inr":3435036},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":36,"freq":5,"inr":1873656},{"month":"Nov-25","eaf":"EAF-1","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":415,"freq":2,"inr":21599090},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":726,"freq":4,"inr":37785396},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":158,"freq":2,"inr":8223268},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":79,"freq":10,"inr":4111634},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":10,"freq":1,"inr":520460},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":9,"freq":2,"inr":468414},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":13,"freq":2,"inr":676598},{"month":"Nov-25","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":598,"freq":13,"inr":31123508},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":6,"freq":1,"inr":312276},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":35,"freq":4,"inr":1821610},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":53,"freq":8,"inr":2758438},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"EBT_HousingJam","isMgmt":false,"minutes":2,"freq":1,"inr":104092},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":30,"freq":4,"inr":1561380},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":11,"freq":1,"inr":572506},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":12,"freq":2,"inr":624552},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Breakage","isMgmt":false,"minutes":16,"freq":1,"inr":832736},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":434,"freq":57,"inr":22587964},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_StickerClean","isMgmt":false,"minutes":9,"freq":1,"inr":468414},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":102,"freq":15,"inr":5308692},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":24,"freq":3,"inr":1249104},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":63,"freq":5,"inr":3278898},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":9,"freq":1,"inr":468414},{"month":"Nov-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":13,"freq":4,"inr":676598},{"month":"Nov-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":85,"freq":1,"inr":4423910},{"month":"Nov-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":955,"freq":2,"inr":49703930},{"month":"Nov-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":325,"freq":3,"inr":16914950},{"month":"Nov-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":40,"freq":1,"inr":2081840},{"month":"Nov-25","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":36,"freq":2,"inr":1873656},{"month":"Nov-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":164,"freq":9,"inr":8535544},{"month":"Nov-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":43,"freq":3,"inr":2237978},{"month":"Nov-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":759,"freq":149,"inr":39502914},{"month":"Nov-25","eaf":"EAF-1","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":10,"freq":1,"inr":520460},{"month":"Nov-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":245,"freq":22,"inr":12751270},{"month":"Nov-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":76,"freq":1,"inr":3955496},{"month":"Nov-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":594,"freq":7,"inr":30915324},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":328,"freq":11,"inr":17071088},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":180,"freq":8,"inr":9368280},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":43,"freq":4,"inr":2237978},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":380,"freq":13,"inr":19777480},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":30,"freq":3,"inr":1561380},{"month":"Nov-25","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":166,"freq":7,"inr":8639636},{"month":"Nov-25","eaf":"EAF-2","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":23,"freq":2,"inr":1197058},{"month":"Nov-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":3,"freq":1,"inr":156138},{"month":"Nov-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":153,"freq":17,"inr":7963038},{"month":"Nov-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":707,"freq":98,"inr":36796522},{"month":"Nov-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":461,"freq":68,"inr":23993206},{"month":"Nov-25","eaf":"EAF-2","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":3,"freq":1,"inr":156138},{"month":"Nov-25","eaf":"EAF-2","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":28,"freq":2,"inr":1457288},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":20,"freq":1,"inr":1040920},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":84,"freq":2,"inr":4371864},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":2,"freq":1,"inr":104092},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Inclinometer","isMgmt":false,"minutes":28,"freq":1,"inr":1457288},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":24,"freq":4,"inr":1249104},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":25,"freq":2,"inr":1301150},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Suction","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":8,"freq":2,"inr":416368},{"month":"Nov-25","eaf":"EAF-2","agency":"Electrical","code":"FTP,IDFAN-1/2/3","isMgmt":false,"minutes":19,"freq":2,"inr":988874},{"month":"Nov-25","eaf":"EAF-2","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":352,"freq":19,"inr":18320192},{"month":"Nov-25","eaf":"EAF-2","agency":"External","code":"Civil","isMgmt":false,"minutes":27,"freq":5,"inr":1405242},{"month":"Nov-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":95,"freq":11,"inr":4944370},{"month":"Nov-25","eaf":"EAF-2","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":17,"freq":3,"inr":884782},{"month":"Nov-25","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":29,"freq":5,"inr":1509334},{"month":"Nov-25","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":54,"freq":4,"inr":2810484},{"month":"Nov-25","eaf":"EAF-2","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":382,"freq":5,"inr":19881572},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":8,"freq":1,"inr":416368},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"EAF-Consent","isMgmt":false,"minutes":18,"freq":1,"inr":936828},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":46,"freq":1,"inr":2394116},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":17,"freq":3,"inr":884782},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":153,"freq":8,"inr":7963038},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":43,"freq":1,"inr":2237978},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":46,"freq":7,"inr":2394116},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":24,"freq":1,"inr":1249104},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":60,"freq":2,"inr":3122760},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":28,"freq":1,"inr":1457288},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":919,"freq":15,"inr":47830274},{"month":"Nov-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":627,"freq":7,"inr":32632842},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":86,"freq":5,"inr":4475956},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":10,"freq":1,"inr":520460},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":17,"freq":2,"inr":884782},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":6,"freq":1,"inr":312276},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":236,"freq":35,"inr":12282856},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_StickerClean","isMgmt":false,"minutes":11,"freq":1,"inr":572506},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":29,"freq":6,"inr":1509334},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":3,"freq":1,"inr":156138},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":28,"freq":2,"inr":1457288},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":67,"freq":2,"inr":3487082},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"Tapping_TrackJam","isMgmt":false,"minutes":12,"freq":1,"inr":624552},{"month":"Nov-25","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":25,"freq":4,"inr":1301150},{"month":"Nov-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":865,"freq":3,"inr":45019790},{"month":"Nov-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":613,"freq":3,"inr":31904198},{"month":"Nov-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":69,"freq":2,"inr":3591174},{"month":"Nov-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":68,"freq":3,"inr":3539128},{"month":"Nov-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":99,"freq":6,"inr":5152554},{"month":"Nov-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":46,"freq":2,"inr":2394116},{"month":"Nov-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":650,"freq":106,"inr":33829900},{"month":"Nov-25","eaf":"EAF-2","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":15,"freq":2,"inr":780690},{"month":"Nov-25","eaf":"EAF-2","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":367,"freq":4,"inr":19100882},{"month":"Nov-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":182,"freq":14,"inr":9472372},{"month":"Nov-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":207,"freq":9,"inr":10773522},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":75,"freq":2,"inr":3903450},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":39,"freq":5,"inr":2029794},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":15,"freq":1,"inr":780690},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":119,"freq":5,"inr":6193474},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":436,"freq":22,"inr":22692056},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Segment2&3_change","isMgmt":false,"minutes":17,"freq":1,"inr":884782},{"month":"Nov-25","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":107,"freq":2,"inr":5568922},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":38,"freq":4,"inr":1977748},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":178,"freq":20,"inr":9264188},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":18,"freq":2,"inr":936828},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":89,"freq":12,"inr":4632094},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":219,"freq":18,"inr":11398074},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":10,"freq":1,"inr":520460},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":72,"freq":3,"inr":3747312},{"month":"Nov-25","eaf":"EAF-3","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":69,"freq":4,"inr":3591174},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":269,"freq":4,"inr":14000374},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Hydraulic","isMgmt":false,"minutes":16,"freq":3,"inr":832736},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Inclinometer","isMgmt":false,"minutes":8,"freq":1,"inr":416368},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":10,"freq":2,"inr":520460},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-PLC","isMgmt":false,"minutes":20,"freq":1,"inr":1040920},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Secondary","isMgmt":false,"minutes":9,"freq":1,"inr":468414},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Tilting","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-3","agency":"Electrical","code":"Torpedo-1/2","isMgmt":false,"minutes":10,"freq":1,"inr":520460},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":27,"freq":5,"inr":1405242},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":16,"freq":1,"inr":832736},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":8,"freq":1,"inr":416368},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":549,"freq":31,"inr":28573254},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":44,"freq":5,"inr":2290024},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"Civil","isMgmt":false,"minutes":90,"freq":12,"inr":4684140},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":22,"freq":3,"inr":1145012},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":153,"freq":19,"inr":7963038},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":36,"freq":4,"inr":1873656},{"month":"Nov-25","eaf":"EAF-3","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":198,"freq":1,"inr":10305108},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":53,"freq":5,"inr":2758438},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":10,"freq":1,"inr":520460},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":15,"freq":1,"inr":780690},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":8,"freq":1,"inr":416368},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":12,"freq":3,"inr":624552},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":64,"freq":11,"inr":3330944},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":110,"freq":7,"inr":5725060},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":86,"freq":5,"inr":4475956},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":134,"freq":2,"inr":6974164},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":15,"freq":3,"inr":780690},{"month":"Nov-25","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":21,"freq":1,"inr":1092966},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":32,"freq":4,"inr":1665472},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"EBT_Filling","isMgmt":false,"minutes":18,"freq":4,"inr":936828},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":33,"freq":4,"inr":1717518},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":368,"freq":52,"inr":19152928},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":68,"freq":12,"inr":3539128},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":49,"freq":10,"inr":2550254},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":8,"freq":1,"inr":416368},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":10,"freq":2,"inr":520460},{"month":"Nov-25","eaf":"EAF-3","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":16,"freq":3,"inr":832736},{"month":"Nov-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":727,"freq":4,"inr":37837442},{"month":"Nov-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":307,"freq":2,"inr":15978122},{"month":"Nov-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":45,"freq":1,"inr":2342070},{"month":"Nov-25","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":11,"freq":2,"inr":572506},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":188,"freq":10,"inr":9784648},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":309,"freq":15,"inr":16082214},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":268,"freq":47,"inr":13948328},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":3,"freq":1,"inr":156138},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":27,"freq":3,"inr":1405242},{"month":"Nov-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":304,"freq":19,"inr":15821984},{"month":"Nov-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":116,"freq":2,"inr":6037336},{"month":"Nov-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":45,"freq":5,"inr":2342070},{"month":"Nov-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":127,"freq":8,"inr":6609842},{"month":"Nov-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":190,"freq":9,"inr":9888740},{"month":"Nov-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":206,"freq":9,"inr":10721476},{"month":"Nov-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":249,"freq":14,"inr":12959454},{"month":"Nov-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":133,"freq":3,"inr":6922118},{"month":"Nov-25","eaf":"EAF-4","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":60,"freq":6,"inr":3122760},{"month":"Nov-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":238,"freq":19,"inr":12386948},{"month":"Nov-25","eaf":"EAF-4","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":18,"freq":2,"inr":936828},{"month":"Nov-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":80,"freq":9,"inr":4163680},{"month":"Nov-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":231,"freq":27,"inr":12022626},{"month":"Nov-25","eaf":"EAF-4","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":72,"freq":8,"inr":3747312},{"month":"Nov-25","eaf":"EAF-4","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":44,"freq":1,"inr":2290024},{"month":"Nov-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":10,"freq":1,"inr":520460},{"month":"Nov-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Electrode_1/2/3","isMgmt":false,"minutes":9,"freq":1,"inr":468414},{"month":"Nov-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":10,"freq":2,"inr":520460},{"month":"Nov-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":32,"freq":1,"inr":1665472},{"month":"Nov-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Secondary","isMgmt":false,"minutes":159,"freq":2,"inr":8275314},{"month":"Nov-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-TDR","isMgmt":false,"minutes":18,"freq":1,"inr":936828},{"month":"Nov-25","eaf":"EAF-4","agency":"Electrical","code":"Ladle_Centering_Problem","isMgmt":false,"minutes":10,"freq":1,"inr":520460},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":17,"freq":4,"inr":884782},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":726,"freq":4,"inr":37785396},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":135,"freq":13,"inr":7026210},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":6,"freq":1,"inr":312276},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"Civil","isMgmt":false,"minutes":67,"freq":9,"inr":3487082},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":31,"freq":4,"inr":1613426},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"Monthly_Shutdown","isMgmt":false,"minutes":480,"freq":1,"inr":24982080},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":82,"freq":11,"inr":4267772},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":55,"freq":7,"inr":2862530},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"Power_plant-MRSS_Breaker_trip","isMgmt":false,"minutes":94,"freq":2,"inr":4892324},{"month":"Nov-25","eaf":"EAF-4","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":198,"freq":2,"inr":10305108},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Arm Movement Problem","isMgmt":false,"minutes":14,"freq":1,"inr":728644},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":25,"freq":2,"inr":1301150},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":59,"freq":2,"inr":3070714},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":34,"freq":3,"inr":1769564},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":69,"freq":5,"inr":3591174},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":17,"freq":2,"inr":884782},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":14,"freq":3,"inr":728644},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":29,"freq":3,"inr":1509334},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":13,"freq":2,"inr":676598},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":94,"freq":5,"inr":4892324},{"month":"Nov-25","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":152,"freq":9,"inr":7910992},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":11,"freq":1,"inr":572506},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"Chute_Jam","isMgmt":false,"minutes":50,"freq":1,"inr":2602300},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":22,"freq":2,"inr":1145012},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"Dephosporization","isMgmt":false,"minutes":5,"freq":1,"inr":260230},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":42,"freq":4,"inr":2185932},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":8,"freq":1,"inr":416368},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":15,"freq":2,"inr":780690},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":360,"freq":49,"inr":18736560},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":55,"freq":9,"inr":2862530},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":22,"freq":3,"inr":1145012},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":9,"freq":1,"inr":468414},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":25,"freq":3,"inr":1301150},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":57,"freq":2,"inr":2966622},{"month":"Nov-25","eaf":"EAF-4","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":17,"freq":2,"inr":884782},{"month":"Nov-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":79,"freq":1,"inr":4111634},{"month":"Nov-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1047,"freq":3,"inr":54492162},{"month":"Nov-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":635,"freq":5,"inr":33049210},{"month":"Nov-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":75,"freq":2,"inr":3903450},{"month":"Nov-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":8,"freq":1,"inr":416368},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":12,"freq":2,"inr":624552},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":38,"freq":4,"inr":1977748},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":185,"freq":9,"inr":9628510},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":206,"freq":7,"inr":10721476},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":182,"freq":29,"inr":9472372},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":31,"freq":4,"inr":1613426},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":7,"freq":1,"inr":364322},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":130,"freq":1,"inr":6765980},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":20,"freq":2,"inr":1040920},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":263,"freq":17,"inr":13688098},{"month":"Nov-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":31,"freq":3,"inr":1613426},{"month":"Oct-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":80,"freq":6,"inr":3935040},{"month":"Oct-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":48,"freq":5,"inr":2361024},{"month":"Oct-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":191,"freq":9,"inr":9394908},{"month":"Oct-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":319,"freq":9,"inr":15690972},{"month":"Oct-25","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":230,"freq":13,"inr":11313240},{"month":"Oct-25","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":40,"freq":5,"inr":1967520},{"month":"Oct-25","eaf":"EAF-1","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":35,"freq":2,"inr":1721580},{"month":"Oct-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":25,"freq":3,"inr":1229700},{"month":"Oct-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":218,"freq":32,"inr":10722984},{"month":"Oct-25","eaf":"EAF-1","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":7,"freq":1,"inr":344316},{"month":"Oct-25","eaf":"EAF-1","agency":"Crane","code":"Crane_403","isMgmt":false,"minutes":7,"freq":1,"inr":344316},{"month":"Oct-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":15,"freq":2,"inr":737820},{"month":"Oct-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":61,"freq":3,"inr":3000468},{"month":"Oct-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":83,"freq":7,"inr":4082604},{"month":"Oct-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":45,"freq":3,"inr":2213460},{"month":"Oct-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Secondary","isMgmt":false,"minutes":130,"freq":1,"inr":6394440},{"month":"Oct-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-TDR","isMgmt":false,"minutes":6,"freq":1,"inr":295128},{"month":"Oct-25","eaf":"EAF-1","agency":"Electrical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":9,"freq":1,"inr":442692},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":35,"freq":4,"inr":1721580},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":13,"freq":1,"inr":639444},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":892,"freq":28,"inr":43875696},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":374,"freq":28,"inr":18396312},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":14,"freq":2,"inr":688632},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":108,"freq":4,"inr":5312304},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":407,"freq":57,"inr":20019516},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":18,"freq":2,"inr":885384},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":147,"freq":21,"inr":7230636},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":29,"freq":1,"inr":1426452},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":26,"freq":3,"inr":1278888},{"month":"Oct-25","eaf":"EAF-1","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":312,"freq":2,"inr":15346656},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":31,"freq":3,"inr":1524828},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":35,"freq":3,"inr":1721580},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Duct_line_leakage","isMgmt":false,"minutes":14,"freq":1,"inr":688632},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":225,"freq":5,"inr":11067300},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":86,"freq":11,"inr":4230168},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":62,"freq":2,"inr":3049656},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":63,"freq":1,"inr":3098844},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":70,"freq":5,"inr":3443160},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":25,"freq":2,"inr":1229700},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":19,"freq":3,"inr":934572},{"month":"Oct-25","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":286,"freq":14,"inr":14067768},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"Decarburization","isMgmt":false,"minutes":20,"freq":2,"inr":983760},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"Dephosporization","isMgmt":false,"minutes":7,"freq":1,"inr":344316},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":61,"freq":8,"inr":3000468},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"EBT_HousingJam","isMgmt":false,"minutes":4,"freq":1,"inr":196752},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":23,"freq":3,"inr":1131324},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":45,"freq":6,"inr":2213460},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":594,"freq":70,"inr":29217672},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":126,"freq":20,"inr":6197688},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":22,"freq":3,"inr":1082136},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":20,"freq":2,"inr":983760},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":53,"freq":5,"inr":2606964},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":42,"freq":3,"inr":2065896},{"month":"Oct-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":14,"freq":3,"inr":688632},{"month":"Oct-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":711,"freq":5,"inr":34972668},{"month":"Oct-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":64,"freq":2,"inr":3148032},{"month":"Oct-25","eaf":"EAF-1","agency":"Quality_Lab","code":"Spectro_breakdown","isMgmt":false,"minutes":9,"freq":2,"inr":442692},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":56,"freq":3,"inr":2754528},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":21,"freq":2,"inr":1032948},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":273,"freq":12,"inr":13428324},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":96,"freq":6,"inr":4722048},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":827,"freq":145,"inr":40678476},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":20,"freq":1,"inr":983760},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":148,"freq":15,"inr":7279824},{"month":"Oct-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":22,"freq":1,"inr":1082136},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":12,"freq":1,"inr":590256},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":46,"freq":4,"inr":2262648},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":11,"freq":1,"inr":541068},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":214,"freq":14,"inr":10526232},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":259,"freq":11,"inr":12739692},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":19,"freq":1,"inr":934572},{"month":"Oct-25","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":180,"freq":6,"inr":8853840},{"month":"Oct-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":46,"freq":9,"inr":2262648},{"month":"Oct-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":59,"freq":2,"inr":2902092},{"month":"Oct-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":15,"freq":3,"inr":737820},{"month":"Oct-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":423,"freq":78,"inr":20806524},{"month":"Oct-25","eaf":"EAF-2","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":8,"freq":2,"inr":393504},{"month":"Oct-25","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":25,"freq":1,"inr":1229700},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":25,"freq":2,"inr":1229700},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Flow switch","isMgmt":false,"minutes":2,"freq":1,"inr":98376},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":34,"freq":4,"inr":1672392},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":57,"freq":5,"inr":2803716},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Secondary","isMgmt":false,"minutes":12,"freq":1,"inr":590256},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-2","agency":"Electrical","code":"LRF-Breakdown","isMgmt":false,"minutes":13,"freq":1,"inr":639444},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":26,"freq":1,"inr":1278888},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":1011,"freq":36,"inr":49729068},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":567,"freq":44,"inr":27889596},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":59,"freq":5,"inr":2902092},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":124,"freq":15,"inr":6099312},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":36,"freq":7,"inr":1770768},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":6,"freq":1,"inr":295128},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":42,"freq":4,"inr":2065896},{"month":"Oct-25","eaf":"EAF-2","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":412,"freq":3,"inr":20265456},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":88,"freq":1,"inr":4328544},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":22,"freq":3,"inr":1082136},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":140,"freq":1,"inr":6886320},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":78,"freq":7,"inr":3836664},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":170,"freq":46,"inr":8361960},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":6,"freq":1,"inr":295128},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":44,"freq":4,"inr":2164272},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":110,"freq":20,"inr":5410680},{"month":"Oct-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":585,"freq":14,"inr":28774980},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"Crane_Engaged","isMgmt":true,"minutes":11,"freq":1,"inr":541068},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":81,"freq":10,"inr":3984228},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Filling","isMgmt":false,"minutes":11,"freq":1,"inr":541068},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"EBT_HousingJam","isMgmt":false,"minutes":2,"freq":1,"inr":98376},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":25,"freq":3,"inr":1229700},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":21,"freq":4,"inr":1032948},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":482,"freq":68,"inr":23708616},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":133,"freq":24,"inr":6542004},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":12,"freq":2,"inr":590256},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":12,"freq":2,"inr":590256},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":13,"freq":1,"inr":639444},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"Slagdoor_Lancing","isMgmt":true,"minutes":112,"freq":1,"inr":5509056},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"Tapping_TrackJam","isMgmt":false,"minutes":18,"freq":1,"inr":885384},{"month":"Oct-25","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":27,"freq":6,"inr":1328076},{"month":"Oct-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":90,"freq":1,"inr":4426920},{"month":"Oct-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":640,"freq":3,"inr":31480320},{"month":"Oct-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":70,"freq":2,"inr":3443160},{"month":"Oct-25","eaf":"EAF-2","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":28,"freq":2,"inr":1377264},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":52,"freq":4,"inr":2557776},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":238,"freq":18,"inr":11706744},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":229,"freq":11,"inr":11264052},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":586,"freq":102,"inr":28824168},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":5,"freq":2,"inr":245940},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":42,"freq":4,"inr":2065896},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":178,"freq":14,"inr":8755464},{"month":"Oct-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":4,"freq":1,"inr":196752},{"month":"Oct-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":61,"freq":2,"inr":3000468},{"month":"Oct-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":370,"freq":10,"inr":18199560},{"month":"Oct-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":196,"freq":7,"inr":9640848},{"month":"Oct-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":18,"freq":2,"inr":885384},{"month":"Oct-25","eaf":"EAF-3","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":232,"freq":8,"inr":11411616},{"month":"Oct-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":55,"freq":4,"inr":2705340},{"month":"Oct-25","eaf":"EAF-3","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":165,"freq":19,"inr":8116020},{"month":"Oct-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":38,"freq":7,"inr":1869144},{"month":"Oct-25","eaf":"EAF-3","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":4,"freq":1,"inr":196752},{"month":"Oct-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":11,"freq":2,"inr":541068},{"month":"Oct-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":81,"freq":6,"inr":3984228},{"month":"Oct-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":15,"freq":2,"inr":737820},{"month":"Oct-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Secondary_bus_tube","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Trafo","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":16,"freq":2,"inr":787008},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":20,"freq":3,"inr":983760},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":806,"freq":25,"inr":39645528},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":343,"freq":33,"inr":16871484},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":71,"freq":5,"inr":3492348},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":211,"freq":26,"inr":10378668},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":30,"freq":6,"inr":1475640},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":11,"freq":1,"inr":541068},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":45,"freq":3,"inr":2213460},{"month":"Oct-25","eaf":"EAF-3","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":276,"freq":2,"inr":13575888},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":99,"freq":2,"inr":4869612},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":29,"freq":3,"inr":1426452},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":53,"freq":2,"inr":2606964},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":48,"freq":11,"inr":2361024},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":198,"freq":16,"inr":9739224},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":12,"freq":1,"inr":590256},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":32,"freq":5,"inr":1574016},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":58,"freq":4,"inr":2852904},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":82,"freq":7,"inr":4033416},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":138,"freq":8,"inr":6787944},{"month":"Oct-25","eaf":"EAF-3","agency":"Mechanical","code":"Slagdoor_Lancing","isMgmt":true,"minutes":148,"freq":2,"inr":7279824},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"EBT_Filling","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":17,"freq":2,"inr":836196},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":53,"freq":7,"inr":2606964},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Breakage","isMgmt":false,"minutes":15,"freq":1,"inr":737820},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":502,"freq":63,"inr":24692376},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":117,"freq":19,"inr":5754996},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":25,"freq":5,"inr":1229700},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":19,"freq":3,"inr":934572},{"month":"Oct-25","eaf":"EAF-3","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":25,"freq":4,"inr":1229700},{"month":"Oct-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":820,"freq":5,"inr":40334160},{"month":"Oct-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":70,"freq":3,"inr":3443160},{"month":"Oct-25","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample missing","isMgmt":false,"minutes":7,"freq":1,"inr":344316},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":104,"freq":5,"inr":5115552},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":249,"freq":13,"inr":12247812},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":197,"freq":8,"inr":9690036},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":349,"freq":61,"inr":17166612},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","code":"Launder_unavailable","isMgmt":false,"minutes":4,"freq":1,"inr":196752},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","code":"Soaking","isMgmt":false,"minutes":6,"freq":1,"inr":295128},{"month":"Oct-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":111,"freq":6,"inr":5459868},{"month":"Oct-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":98,"freq":1,"inr":4820424},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":24,"freq":1,"inr":1180512},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":47,"freq":2,"inr":2311836},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":231,"freq":10,"inr":11362428},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":17,"freq":2,"inr":836196},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":12,"freq":1,"inr":590256},{"month":"Oct-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":99,"freq":4,"inr":4869612},{"month":"Oct-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":7,"freq":1,"inr":344316},{"month":"Oct-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":23,"freq":3,"inr":1131324},{"month":"Oct-25","eaf":"EAF-4","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":20,"freq":1,"inr":983760},{"month":"Oct-25","eaf":"EAF-4","agency":"Crane","code":"Crane_404","isMgmt":false,"minutes":14,"freq":1,"inr":688632},{"month":"Oct-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Consent","isMgmt":false,"minutes":11,"freq":1,"inr":541068},{"month":"Oct-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Mast/Arm-1/2/3","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":24,"freq":1,"inr":1180512},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"BF-Shutdown","isMgmt":false,"minutes":653,"freq":2,"inr":32119764},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":616,"freq":34,"inr":30299808},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":413,"freq":26,"inr":20314644},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":70,"freq":4,"inr":3443160},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":71,"freq":2,"inr":3492348},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":182,"freq":18,"inr":8952216},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":29,"freq":5,"inr":1426452},{"month":"Oct-25","eaf":"EAF-4","agency":"External","code":"Power_plant-Power_Failure","isMgmt":false,"minutes":214,"freq":2,"inr":10526232},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":26,"freq":5,"inr":1278888},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":40,"freq":1,"inr":1967520},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":68,"freq":3,"inr":3344784},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":8,"freq":1,"inr":393504},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":25,"freq":2,"inr":1229700},{"month":"Oct-25","eaf":"EAF-4","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":3970,"freq":15,"inr":195276360},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"Chute_Jam","isMgmt":false,"minutes":189,"freq":2,"inr":9296532},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":41,"freq":4,"inr":2016708},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":25,"freq":2,"inr":1229700},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":30,"freq":2,"inr":1475640},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":206,"freq":29,"inr":10132728},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":43,"freq":9,"inr":2115084},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":31,"freq":6,"inr":1524828},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":49,"freq":3,"inr":2410212},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"Shell Top/ Roof/ Delta/ Elbow Cleaning","isMgmt":false,"minutes":331,"freq":2,"inr":16281228},{"month":"Oct-25","eaf":"EAF-4","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":63,"freq":14,"inr":3098844},{"month":"Oct-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":628,"freq":5,"inr":30890064},{"month":"Oct-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":40,"freq":1,"inr":1967520},{"month":"Oct-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Unknown","isMgmt":false,"minutes":393,"freq":1,"inr":19330884},{"month":"Oct-25","eaf":"EAF-4","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":10,"freq":1,"inr":491880},{"month":"Oct-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample missing","isMgmt":false,"minutes":5,"freq":1,"inr":245940},{"month":"Oct-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":6,"freq":1,"inr":295128},{"month":"Oct-25","eaf":"EAF-4","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":42,"freq":1,"inr":2065896},{"month":"Oct-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":88,"freq":5,"inr":4328544},{"month":"Oct-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":243,"freq":7,"inr":11952684},{"month":"Oct-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":146,"freq":7,"inr":7181448},{"month":"Oct-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":113,"freq":25,"inr":5558244},{"month":"Oct-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":161,"freq":9,"inr":7919268},{"month":"Sep-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":136,"freq":6,"inr":7121640},{"month":"Sep-25","eaf":"EAF-1","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":304,"freq":10,"inr":15918960},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"CSP_Power_Failure","isMgmt":false,"minutes":31,"freq":1,"inr":1623315},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":114,"freq":5,"inr":5969610},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":545,"freq":18,"inr":28538925},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Segment_1_change","isMgmt":false,"minutes":15,"freq":1,"inr":785475},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster1-Segment_2&3_change","isMgmt":false,"minutes":57,"freq":5,"inr":2984805},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":3,"freq":1,"inr":157095},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":239,"freq":11,"inr":12515235},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":16,"freq":1,"inr":837840},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Caster","code":"Caster2-Segment2&3_change","isMgmt":false,"minutes":12,"freq":1,"inr":628380},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":106,"freq":4,"inr":5550690},{"month":"Sep-25","eaf":"EAF-1","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":394,"freq":10,"inr":20631810},{"month":"Sep-25","eaf":"EAF-1","agency":"Crane","code":"Crane_101","isMgmt":false,"minutes":7,"freq":1,"inr":366555},{"month":"Sep-25","eaf":"EAF-1","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":10,"freq":1,"inr":523650},{"month":"Sep-25","eaf":"EAF-1","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":27,"freq":4,"inr":1413855},{"month":"Sep-25","eaf":"EAF-1","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":16,"freq":1,"inr":837840},{"month":"Sep-25","eaf":"EAF-1","agency":"Crane","code":"Crane_401","isMgmt":false,"minutes":11,"freq":1,"inr":576015},{"month":"Sep-25","eaf":"EAF-1","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":58,"freq":4,"inr":3037170},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Bumper","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":3,"freq":1,"inr":157095},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Electrode_1/2/3","isMgmt":false,"minutes":4,"freq":1,"inr":209460},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-LTC","isMgmt":false,"minutes":9,"freq":1,"inr":471285},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":12,"freq":2,"inr":628380},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":8,"freq":1,"inr":418920},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Tilting","isMgmt":false,"minutes":4,"freq":1,"inr":209460},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-Trafo","isMgmt":false,"minutes":2,"freq":1,"inr":104730},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":8,"freq":1,"inr":418920},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"Fume_Extraction_system","isMgmt":false,"minutes":31,"freq":1,"inr":1623315},{"month":"Sep-25","eaf":"EAF-1","agency":"Electrical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":35,"freq":3,"inr":1832775},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":3,"freq":1,"inr":157095},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":18,"freq":2,"inr":942570},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":39,"freq":5,"inr":2042235},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":40,"freq":4,"inr":2094600},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":14,"freq":2,"inr":733110},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":24,"freq":1,"inr":1256760},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":486,"freq":60,"inr":25449390},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":64,"freq":3,"inr":3351360},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":45,"freq":6,"inr":2356425},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":20,"freq":1,"inr":1047300},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":54,"freq":7,"inr":2827710},{"month":"Sep-25","eaf":"EAF-1","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":25,"freq":3,"inr":1309125},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":12,"freq":1,"inr":628380},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":63,"freq":3,"inr":3298995},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":80,"freq":3,"inr":4189200},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":16,"freq":3,"inr":837840},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":117,"freq":5,"inr":6126705},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":66,"freq":12,"inr":3456090},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":102,"freq":2,"inr":5341230},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":7,"freq":1,"inr":366555},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":99,"freq":9,"inr":5184135},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":105,"freq":3,"inr":5498325},{"month":"Sep-25","eaf":"EAF-1","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":356,"freq":4,"inr":18641940},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":9,"freq":1,"inr":471285},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"Decarburization","isMgmt":false,"minutes":13,"freq":2,"inr":680745},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"Dephosporization","isMgmt":false,"minutes":17,"freq":2,"inr":890205},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":61,"freq":10,"inr":3194265},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":13,"freq":2,"inr":680745},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":36,"freq":3,"inr":1885140},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":3,"freq":1,"inr":157095},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Breakage","isMgmt":false,"minutes":14,"freq":1,"inr":733110},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":546,"freq":64,"inr":28591290},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":133,"freq":22,"inr":6964545},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":25,"freq":6,"inr":1309125},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":10,"freq":3,"inr":523650},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":29,"freq":3,"inr":1518585},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":6,"freq":1,"inr":314190},{"month":"Sep-25","eaf":"EAF-1","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":26,"freq":7,"inr":1361490},{"month":"Sep-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":173,"freq":2,"inr":9059145},{"month":"Sep-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":980,"freq":9,"inr":51317700},{"month":"Sep-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":610,"freq":4,"inr":31942650},{"month":"Sep-25","eaf":"EAF-1","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":103,"freq":2,"inr":5393595},{"month":"Sep-25","eaf":"EAF-1","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":6,"freq":1,"inr":314190},{"month":"Sep-25","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample missing","isMgmt":false,"minutes":10,"freq":2,"inr":523650},{"month":"Sep-25","eaf":"EAF-1","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":20,"freq":3,"inr":1047300},{"month":"Sep-25","eaf":"EAF-1","agency":"Quality_Lab","code":"Spectro_breakdown","isMgmt":false,"minutes":17,"freq":2,"inr":890205},{"month":"Sep-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":34,"freq":3,"inr":1780410},{"month":"Sep-25","eaf":"EAF-1","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":96,"freq":7,"inr":5027040},{"month":"Sep-25","eaf":"EAF-1","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":142,"freq":8,"inr":7435830},{"month":"Sep-25","eaf":"EAF-1","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":610,"freq":122,"inr":31942650},{"month":"Sep-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":309,"freq":18,"inr":16180785},{"month":"Sep-25","eaf":"EAF-1","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":48,"freq":3,"inr":2513520},{"month":"Sep-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":180,"freq":5,"inr":9425700},{"month":"Sep-25","eaf":"EAF-2","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":259,"freq":17,"inr":13562535},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":110,"freq":5,"inr":5760150},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":680,"freq":22,"inr":35608200},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":247,"freq":10,"inr":12934155},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster1-Segment_2&3_change","isMgmt":false,"minutes":47,"freq":4,"inr":2461155},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":38,"freq":2,"inr":1989870},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":482,"freq":15,"inr":25239930},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":16,"freq":2,"inr":837840},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":223,"freq":9,"inr":11677395},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":77,"freq":6,"inr":4032105},{"month":"Sep-25","eaf":"EAF-2","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":432,"freq":9,"inr":22621680},{"month":"Sep-25","eaf":"EAF-2","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":49,"freq":4,"inr":2565885},{"month":"Sep-25","eaf":"EAF-2","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":71,"freq":7,"inr":3717915},{"month":"Sep-25","eaf":"EAF-2","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":19,"freq":4,"inr":994935},{"month":"Sep-25","eaf":"EAF-2","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":106,"freq":18,"inr":5550690},{"month":"Sep-25","eaf":"EAF-2","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":78,"freq":3,"inr":4084470},{"month":"Sep-25","eaf":"EAF-2","agency":"Crane","code":"EAF_DSL","isMgmt":false,"minutes":23,"freq":1,"inr":1204395},{"month":"Sep-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Communication","isMgmt":false,"minutes":37,"freq":2,"inr":1937505},{"month":"Sep-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-EBT","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Inclinometer","isMgmt":false,"minutes":13,"freq":1,"inr":680745},{"month":"Sep-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":16,"freq":2,"inr":837840},{"month":"Sep-25","eaf":"EAF-2","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":30,"freq":4,"inr":1570950},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":48,"freq":7,"inr":2513520},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":15,"freq":2,"inr":785475},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":29,"freq":3,"inr":1518585},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":120,"freq":16,"inr":6283800},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":60,"freq":7,"inr":3141900},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":73,"freq":12,"inr":3822645},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":30,"freq":2,"inr":1570950},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":48,"freq":8,"inr":2513520},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":35,"freq":2,"inr":1832775},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"PPC-LRF_Heat_Not_Planned","isMgmt":true,"minutes":30,"freq":1,"inr":1570950},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":48,"freq":5,"inr":2513520},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":53,"freq":5,"inr":2775345},{"month":"Sep-25","eaf":"EAF-2","agency":"External","code":"Power_plant-MRSS_Breaker_trip","isMgmt":false,"minutes":10,"freq":1,"inr":523650},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":10,"freq":2,"inr":523650},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":48,"freq":3,"inr":2513520},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":16,"freq":3,"inr":837840},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":66,"freq":4,"inr":3456090},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Fume_Extraction_system","isMgmt":false,"minutes":17,"freq":2,"inr":890205},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":188,"freq":44,"inr":9844620},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":15,"freq":1,"inr":785475},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":53,"freq":4,"inr":2775345},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":104,"freq":6,"inr":5445960},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":34,"freq":10,"inr":1780410},{"month":"Sep-25","eaf":"EAF-2","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":327,"freq":7,"inr":17123355},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":10,"freq":1,"inr":523650},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":72,"freq":11,"inr":3770280},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":4,"freq":1,"inr":209460},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":397,"freq":62,"inr":20788905},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":118,"freq":23,"inr":6179070},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"Furnace_Inspection","isMgmt":false,"minutes":104,"freq":2,"inr":5445960},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":47,"freq":11,"inr":2461155},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":19,"freq":2,"inr":994935},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"LRF Operation","isMgmt":true,"minutes":28,"freq":2,"inr":1466220},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"Slagdoor_Cleaning","isMgmt":true,"minutes":10,"freq":1,"inr":523650},{"month":"Sep-25","eaf":"EAF-2","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":47,"freq":10,"inr":2461155},{"month":"Sep-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":123,"freq":2,"inr":6440895},{"month":"Sep-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":901,"freq":12,"inr":47180865},{"month":"Sep-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":538,"freq":3,"inr":28172370},{"month":"Sep-25","eaf":"EAF-2","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":64,"freq":2,"inr":3351360},{"month":"Sep-25","eaf":"EAF-2","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":25,"freq":2,"inr":1309125},{"month":"Sep-25","eaf":"EAF-2","agency":"Quality_Lab","code":"EAF-Sample missing","isMgmt":false,"minutes":22,"freq":2,"inr":1152030},{"month":"Sep-25","eaf":"EAF-2","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":35,"freq":5,"inr":1832775},{"month":"Sep-25","eaf":"EAF-2","agency":"Quality_Lab","code":"Spectro_breakdown","isMgmt":false,"minutes":16,"freq":2,"inr":837840},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":11,"freq":2,"inr":576015},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":217,"freq":16,"inr":11363205},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":126,"freq":8,"inr":6597990},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":431,"freq":93,"inr":22569315},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","code":"Pre_mature_failure","isMgmt":false,"minutes":77,"freq":1,"inr":4032105},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":233,"freq":14,"inr":12201045},{"month":"Sep-25","eaf":"EAF-2","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":26,"freq":2,"inr":1361490},{"month":"Sep-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":79,"freq":4,"inr":4136835},{"month":"Sep-25","eaf":"EAF-3","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":117,"freq":11,"inr":6126705},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":93,"freq":6,"inr":4869945},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":414,"freq":22,"inr":21679110},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":87,"freq":1,"inr":4555755},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":73,"freq":6,"inr":3822645},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster1-Segment_2&3_change","isMgmt":false,"minutes":22,"freq":1,"inr":1152030},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":24,"freq":3,"inr":1256760},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":500,"freq":13,"inr":26182500},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":97,"freq":4,"inr":5079405},{"month":"Sep-25","eaf":"EAF-3","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":363,"freq":8,"inr":19008495},{"month":"Sep-25","eaf":"EAF-3","agency":"Crane","code":"Crane_102","isMgmt":false,"minutes":18,"freq":2,"inr":942570},{"month":"Sep-25","eaf":"EAF-3","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":54,"freq":4,"inr":2827710},{"month":"Sep-25","eaf":"EAF-3","agency":"Crane","code":"Crane_201","isMgmt":false,"minutes":28,"freq":3,"inr":1466220},{"month":"Sep-25","eaf":"EAF-3","agency":"Crane","code":"Crane_202","isMgmt":false,"minutes":4,"freq":1,"inr":209460},{"month":"Sep-25","eaf":"EAF-3","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":78,"freq":14,"inr":4084470},{"month":"Sep-25","eaf":"EAF-3","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":40,"freq":7,"inr":2094600},{"month":"Sep-25","eaf":"EAF-3","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":202,"freq":9,"inr":10577730},{"month":"Sep-25","eaf":"EAF-3","agency":"Electrical","code":"Arm Movement Problem","isMgmt":false,"minutes":6,"freq":1,"inr":314190},{"month":"Sep-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":26,"freq":3,"inr":1361490},{"month":"Sep-25","eaf":"EAF-3","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":10,"freq":1,"inr":523650},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":11,"freq":2,"inr":576015},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":55,"freq":6,"inr":2880075},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":17,"freq":1,"inr":890205},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":6,"freq":1,"inr":314190},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":31,"freq":4,"inr":1623315},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":27,"freq":2,"inr":1413855},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"DRI-quality_poor","isMgmt":false,"minutes":10,"freq":1,"inr":523650},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Hopper_Jam_due_to_Over_Size_Lime","isMgmt":false,"minutes":89,"freq":2,"inr":4660485},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":58,"freq":8,"inr":3037170},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":146,"freq":19,"inr":7645290},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":55,"freq":1,"inr":2880075},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":67,"freq":7,"inr":3508455},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":40,"freq":5,"inr":2094600},{"month":"Sep-25","eaf":"EAF-3","agency":"External","code":"Slagpit_Cleaning","isMgmt":true,"minutes":336,"freq":2,"inr":17594640},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":21,"freq":3,"inr":1099665},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":80,"freq":4,"inr":4189200},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":17,"freq":2,"inr":890205},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":15,"freq":3,"inr":785475},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":74,"freq":15,"inr":3875010},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Hot_metal_transfer_car","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":15,"freq":1,"inr":785475},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Material-handling-Hopper_&_Chute","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":68,"freq":4,"inr":3560820},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":39,"freq":6,"inr":2042235},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-3","agency":"Mechanical","code":"Water_Cooled-Roof_&_Elbow","isMgmt":false,"minutes":11,"freq":2,"inr":576015},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"Charging_Delay","isMgmt":true,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":37,"freq":5,"inr":1937505},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":14,"freq":3,"inr":733110},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"EBT_NotFreeOpening","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":35,"freq":6,"inr":1832775},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":478,"freq":66,"inr":25030470},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":83,"freq":14,"inr":4346295},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":48,"freq":11,"inr":2513520},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"HM_PouringDelay","isMgmt":true,"minutes":22,"freq":3,"inr":1152030},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":8,"freq":1,"inr":418920},{"month":"Sep-25","eaf":"EAF-3","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":7,"freq":2,"inr":366555},{"month":"Sep-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":90,"freq":1,"inr":4712850},{"month":"Sep-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1296,"freq":6,"inr":67865040},{"month":"Sep-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":615,"freq":3,"inr":32204475},{"month":"Sep-25","eaf":"EAF-3","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":60,"freq":2,"inr":3141900},{"month":"Sep-25","eaf":"EAF-3","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":6,"freq":1,"inr":314190},{"month":"Sep-25","eaf":"EAF-3","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":16,"freq":2,"inr":837840},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":25,"freq":4,"inr":1309125},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":253,"freq":14,"inr":13248345},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":240,"freq":13,"inr":12567600},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","code":"Furnace_Inspection","isMgmt":false,"minutes":4,"freq":1,"inr":209460},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":278,"freq":60,"inr":14557470},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":7,"freq":1,"inr":366555},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":302,"freq":16,"inr":15814230},{"month":"Sep-25","eaf":"EAF-3","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":12,"freq":1,"inr":628380},{"month":"Sep-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Breakdown","isMgmt":false,"minutes":216,"freq":6,"inr":11310840},{"month":"Sep-25","eaf":"EAF-4","agency":"Billet_Caster","code":"Not_ready","isMgmt":false,"minutes":92,"freq":10,"inr":4817580},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"CSP_Power_Failure","isMgmt":false,"minutes":115,"freq":1,"inr":6021975},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Abort","isMgmt":false,"minutes":126,"freq":2,"inr":6597990},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Breakout","isMgmt":false,"minutes":455,"freq":18,"inr":23826075},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Mould_change","isMgmt":false,"minutes":46,"freq":1,"inr":2408790},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Normal_Sequence_break","isMgmt":true,"minutes":99,"freq":11,"inr":5184135},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster1-Segment_2&3_change","isMgmt":false,"minutes":23,"freq":2,"inr":1204395},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Abort","isMgmt":false,"minutes":38,"freq":4,"inr":1989870},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Breakout","isMgmt":false,"minutes":296,"freq":13,"inr":15500040},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Mould_change","isMgmt":false,"minutes":23,"freq":2,"inr":1204395},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Normal_Sequence_break","isMgmt":true,"minutes":138,"freq":8,"inr":7226370},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Caster","code":"Caster2-Segment1_change","isMgmt":false,"minutes":14,"freq":1,"inr":733110},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Mill","code":"COBBLE_IN_MILL","isMgmt":false,"minutes":113,"freq":3,"inr":5917245},{"month":"Sep-25","eaf":"EAF-4","agency":"CSP_Mill","code":"PROBLEM_IN_MILL (DURING ROLL CHANGE HEADER HIT BY ROLL)","isMgmt":false,"minutes":319,"freq":9,"inr":16704435},{"month":"Sep-25","eaf":"EAF-4","agency":"Crane","code":"Crane_103","isMgmt":false,"minutes":12,"freq":2,"inr":628380},{"month":"Sep-25","eaf":"EAF-4","agency":"Crane","code":"Crane_203","isMgmt":false,"minutes":120,"freq":18,"inr":6283800},{"month":"Sep-25","eaf":"EAF-4","agency":"Crane","code":"Crane_204","isMgmt":false,"minutes":56,"freq":15,"inr":2932440},{"month":"Sep-25","eaf":"EAF-4","agency":"Crane","code":"Crane_402","isMgmt":false,"minutes":157,"freq":8,"inr":8221305},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-HRR","isMgmt":false,"minutes":40,"freq":1,"inr":2094600},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Lance","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Launder_Car","isMgmt":false,"minutes":4,"freq":1,"inr":209460},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-RMHS","isMgmt":false,"minutes":15,"freq":2,"inr":785475},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-Roof","isMgmt":false,"minutes":14,"freq":2,"inr":733110},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-TDR","isMgmt":false,"minutes":8,"freq":1,"inr":418920},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-VCB","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-4","agency":"Electrical","code":"EAF-WCC","isMgmt":false,"minutes":57,"freq":1,"inr":2984805},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"BF-HM_Temperature_Low","isMgmt":false,"minutes":17,"freq":4,"inr":890205},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"BF-HM_delay_due_to_Loco_Breakdown","isMgmt":false,"minutes":45,"freq":4,"inr":2356425},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"BF-High_Silicon","isMgmt":false,"minutes":22,"freq":4,"inr":1152030},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"BF-Torpedo_Tilting_problem","isMgmt":false,"minutes":21,"freq":2,"inr":1099665},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"BF-Torpedo_Trip","isMgmt":false,"minutes":27,"freq":2,"inr":1413855},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":false,"minutes":81,"freq":10,"inr":4241565},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"BF-Waiting_for_HM","isMgmt":true,"minutes":24,"freq":2,"inr":1256760},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"Lime_plant-Poor_quality_of_lime","isMgmt":false,"minutes":116,"freq":15,"inr":6074340},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"Mix_Gas_Plant-LPG_Pressure_Drop","isMgmt":false,"minutes":18,"freq":1,"inr":942570},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"Oxygen plant-O2_Pressure_low","isMgmt":false,"minutes":88,"freq":12,"inr":4608120},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"PPC-CSP_Backlog_Due_To_Narrow_Section","isMgmt":true,"minutes":47,"freq":3,"inr":2461155},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"Power plant-Insufficient_power","isMgmt":false,"minutes":19,"freq":3,"inr":994935},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"Power_plant-MD_Occured","isMgmt":false,"minutes":53,"freq":4,"inr":2775345},{"month":"Sep-25","eaf":"EAF-4","agency":"External","code":"Slagpit_Cleaning","isMgmt":true,"minutes":23,"freq":2,"inr":1204395},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Cojet_Panel_water_leakage","isMgmt":false,"minutes":10,"freq":1,"inr":523650},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Coke_Injection_system","isMgmt":false,"minutes":39,"freq":3,"inr":2042235},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Copper_Pad_leakage","isMgmt":false,"minutes":6,"freq":1,"inr":314190},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"EBT_flapper_adjustment","isMgmt":false,"minutes":65,"freq":4,"inr":3403725},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Electrode_Gantry","isMgmt":false,"minutes":154,"freq":4,"inr":8064210},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Furnace_tilter_problem","isMgmt":false,"minutes":130,"freq":20,"inr":6807450},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Hot_metal_ladle_tilter","isMgmt":false,"minutes":62,"freq":14,"inr":3246630},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Hydraulic_System","isMgmt":false,"minutes":182,"freq":18,"inr":9530430},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"LRF-Mech","isMgmt":false,"minutes":29,"freq":2,"inr":1518585},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Launder_unavailable_due_to_platform","isMgmt":false,"minutes":42,"freq":8,"inr":2199330},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Oxygen_Injection_system","isMgmt":false,"minutes":32,"freq":3,"inr":1675680},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Pneumatic_system","isMgmt":false,"minutes":29,"freq":1,"inr":1518585},{"month":"Sep-25","eaf":"EAF-4","agency":"Mechanical","code":"Shell_Assembly","isMgmt":false,"minutes":3,"freq":1,"inr":157095},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"Decarburization","isMgmt":false,"minutes":10,"freq":1,"inr":523650},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"EAF_Logistics","isMgmt":true,"minutes":23,"freq":5,"inr":1204395},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"EBT_Jam Lancing","isMgmt":false,"minutes":4,"freq":1,"inr":209460},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"EBT_TopHoleCleaning","isMgmt":false,"minutes":4,"freq":1,"inr":209460},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_Change","isMgmt":false,"minutes":314,"freq":48,"inr":16442610},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"Electrode_adjustment","isMgmt":false,"minutes":86,"freq":15,"inr":4503390},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"HM_LadleMouthJam","isMgmt":true,"minutes":64,"freq":9,"inr":3351360},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"Roof_Jam","isMgmt":false,"minutes":15,"freq":1,"inr":785475},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"Roof_TrackJam","isMgmt":false,"minutes":14,"freq":1,"inr":733110},{"month":"Sep-25","eaf":"EAF-4","agency":"Operations","code":"Top_Pouring","isMgmt":true,"minutes":39,"freq":9,"inr":2042235},{"month":"Sep-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Delta_change","isMgmt":false,"minutes":212,"freq":2,"inr":11101380},{"month":"Sep-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Monthly_Shutdown","isMgmt":false,"minutes":1121,"freq":9,"inr":58701165},{"month":"Sep-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Shell_Change","isMgmt":false,"minutes":335,"freq":2,"inr":17542275},{"month":"Sep-25","eaf":"EAF-4","agency":"Planned_Shutdown","code":"Soaking","isMgmt":false,"minutes":60,"freq":2,"inr":3141900},{"month":"Sep-25","eaf":"EAF-4","agency":"Quality_Lab","code":"Capsule_not_available","isMgmt":true,"minutes":25,"freq":3,"inr":1309125},{"month":"Sep-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample missing","isMgmt":false,"minutes":7,"freq":1,"inr":366555},{"month":"Sep-25","eaf":"EAF-4","agency":"Quality_Lab","code":"EAF-Sample report delay","isMgmt":true,"minutes":21,"freq":4,"inr":1099665},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","code":"EBT Jam","isMgmt":false,"minutes":5,"freq":1,"inr":261825},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_&_bricks_repair","isMgmt":false,"minutes":206,"freq":13,"inr":10787190},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","code":"EBT_Repair","isMgmt":false,"minutes":100,"freq":6,"inr":5236500},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","code":"Fettling","isMgmt":false,"minutes":181,"freq":7,"inr":9478065},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","code":"Gunning","isMgmt":false,"minutes":325,"freq":55,"inr":17018625},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","code":"Launder_refractory_change","isMgmt":false,"minutes":10,"freq":2,"inr":523650},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":false,"minutes":387,"freq":25,"inr":20265255},{"month":"Sep-25","eaf":"EAF-4","agency":"Refractory","code":"Steel_ladle_delay","isMgmt":true,"minutes":10,"freq":1,"inr":523650}],"totals":{"totalDelay":431743,"mgmtDelay":17091,"nonMgmtDelay":414652,"effLossINR":21950606412,"mgmtLossINR":878555020,"nonMgmtLossINR":21072051392,"actualLM":3015827.9,"optLM":3793648.3,"prodLoss":777820.4}}`
);

const C = {
  voidDeep: "#02030A",
  textPrimary: "#EAF0F7",
  textSecondary: "#B8C2CF",
  textMuted: "#7A8696",
  textDim: "#4A5366",
  textFaint: "#2E3645",
  mgmt: "#F59E0B",
  mgmtBright: "#FBBF24",
  mgmtGlow: "rgba(245,158,11,0.35)",
  nonMgmt: "#22D3EE",
  nonMgmtBright: "#67E8F9",
  prod: "#10B981",
  prodBright: "#34D399",
  loss: "#F87171",
  success: "#10B981",
  danger: "#EF4444",
  agencyPalette: [
    "#F59E0B",
    "#22D3EE",
    "#A78BFA",
    "#34D399",
    "#F472B6",
    "#60A5FA",
    "#FB923C",
    "#4ADE80",
    "#FBBF24",
    "#06B6D4",
    "#94A3B8",
  ],
};

const fmtIN = (n) => {
  if (n == null || isNaN(n)) return "—";
  const s = Math.round(n).toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3;
};
const fmtCr = (n) => {
  if (n == null || isNaN(n)) return "—";
  const cr = n / 1e7;
  if (cr >= 100) return cr.toFixed(0) + " Cr";
  if (cr >= 10) return cr.toFixed(1) + " Cr";
  return cr.toFixed(2) + " Cr";
};
const fmtLT = (n) =>
  n == null || isNaN(n) ? "—" : (n / 1e5).toFixed(2) + " LT";
const fmtPct = (n, dp = 1) =>
  n == null || isNaN(n) ? "—" : (n * 100).toFixed(dp) + "%";

// ────────────────────────────────────────────────────────────────────────────
// Aggregation
// ────────────────────────────────────────────────────────────────────────────
function aggregate(data, monthFilter, eafFilter) {
  const monthOK = (m) => monthFilter === "All" || m === monthFilter;
  const eafOK = (e) => eafFilter === "All" || e === eafFilter;

  const eafRows = data.eafMonthly.filter(
    (r) => monthOK(r.month) && eafOK(r.eaf)
  );
  const totalDelay = eafRows.reduce((s, r) => s + r.totalDelay, 0);
  const mgmtDelay = eafRows.reduce((s, r) => s + r.mgmtDelay, 0);
  const effLossINR = eafRows.reduce((s, r) => s + r.effLossINR, 0);
  const mgmtLossINR = eafRows.reduce((s, r) => s + r.mgmtLossINR, 0);

  const monthsInScope = data.monthly.filter((r) => monthOK(r.month));
  const actualLM = monthsInScope.reduce((s, r) => s + r.actualLM, 0);
  const optLM = monthsInScope.reduce((s, r) => s + r.optLM, 0);
  const prodLoss = monthsInScope.reduce((s, r) => s + r.prodLoss, 0);

  const monthlyChart = data.months.map((m) => {
    const rows = data.eafMonthly.filter(
      (r) => r.month === m && (eafFilter === "All" || r.eaf === eafFilter)
    );
    const total = rows.reduce((s, r) => s + r.totalDelay, 0);
    const mgmt = rows.reduce((s, r) => s + r.mgmtDelay, 0);
    return {
      month: m,
      mgmt,
      nonMgmt: total - mgmt,
      total,
      isSelected: m === monthFilter,
    };
  });

  const productionChart = data.monthly.map((r) => ({
    month: r.month,
    actualLM: r.actualLM,
    prodLoss: r.prodLoss,
    optLM: r.optLM,
    util: r.util,
    isSelected: r.month === monthFilter,
  }));

  const eafChart = data.eafs.map((eaf) => {
    const rows = data.eafMonthly.filter(
      (r) => r.eaf === eaf && (monthFilter === "All" || r.month === monthFilter)
    );
    const total = rows.reduce((s, r) => s + r.totalDelay, 0);
    const mgmt = rows.reduce((s, r) => s + r.mgmtDelay, 0);
    return {
      eaf,
      mgmt,
      nonMgmt: total - mgmt,
      total,
      isSelected: eaf === eafFilter,
    };
  });

  const agencyMap = new Map();
  for (const r of data.agency) {
    if (!monthOK(r.month) || !eafOK(r.eaf)) continue;
    if (!agencyMap.has(r.agency)) {
      agencyMap.set(r.agency, {
        agency: r.agency,
        mgmtMin: 0,
        nonMgmtMin: 0,
        totalMin: 0,
        freq: 0,
        inr: 0,
      });
    }
    const a = agencyMap.get(r.agency);
    if (r.isMgmt) a.mgmtMin += r.minutes;
    else a.nonMgmtMin += r.minutes;
    a.totalMin += r.minutes;
    a.freq += r.freq;
    a.inr += r.inr;
  }
  const agencyList = [...agencyMap.values()].sort(
    (a, b) => b.totalMin - a.totalMin
  );

  return {
    totalDelay,
    mgmtDelay,
    nonMgmtDelay: totalDelay - mgmtDelay,
    effLossINR,
    mgmtLossINR,
    mgmtPct: totalDelay > 0 ? mgmtDelay / totalDelay : 0,
    actualLM,
    optLM,
    prodLoss,
    attainment: optLM > 0 ? actualLM / optLM : 0,
    monthlyChart,
    productionChart,
    eafChart,
    agencyList,
  };
}

function getCodes(data, monthFilter, eafFilter, agency) {
  if (!agency) return [];
  const monthOK = (m) => monthFilter === "All" || m === monthFilter;
  const eafOK = (e) => eafFilter === "All" || e === eafFilter;
  const codeMap = new Map();
  for (const r of data.codes) {
    if (r.agency !== agency) continue;
    if (!monthOK(r.month) || !eafOK(r.eaf)) continue;
    const key = r.code + "|" + r.isMgmt;
    if (!codeMap.has(key))
      codeMap.set(key, {
        code: r.code,
        isMgmt: r.isMgmt,
        minutes: 0,
        freq: 0,
        inr: 0,
      });
    const c = codeMap.get(key);
    c.minutes += r.minutes;
    c.freq += r.freq;
    c.inr += r.inr;
  }
  return [...codeMap.values()].sort((a, b) => b.minutes - a.minutes);
}

// ────────────────────────────────────────────────────────────────────────────
// Furnace illustration (header brand element)
// ────────────────────────────────────────────────────────────────────────────
function FurnaceIllustration({ size = 42 }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size}>
      <defs>
        <radialGradient id="moltenCore" cx="50%" cy="60%" r="40%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="40%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </radialGradient>
        <linearGradient id="furnaceShell" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <filter id="moltenGlow">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>
      <rect x="20" y="92" width="80" height="6" fill="#1E293B" />
      <rect x="22" y="98" width="76" height="3" fill="#0F172A" />
      <path
        d="M 30 50 Q 30 35, 60 35 Q 90 35, 90 50 L 90 90 L 30 90 Z"
        fill="url(#furnaceShell)"
        stroke="#64748B"
        strokeWidth="0.5"
      />
      <ellipse
        cx="60"
        cy="35"
        rx="32"
        ry="6"
        fill="#1E293B"
        stroke="#475569"
        strokeWidth="0.5"
      />
      <rect x="48" y="14" width="2.5" height="22" fill="#0F172A" />
      <rect x="59" y="14" width="2.5" height="22" fill="#0F172A" />
      <rect x="70" y="14" width="2.5" height="22" fill="#0F172A" />
      <circle
        cx="49"
        cy="36"
        r="2.5"
        fill="#FBBF24"
        filter="url(#moltenGlow)"
      />
      <circle
        cx="60"
        cy="36"
        r="2.5"
        fill="#FBBF24"
        filter="url(#moltenGlow)"
      />
      <circle
        cx="71"
        cy="36"
        r="2.5"
        fill="#FBBF24"
        filter="url(#moltenGlow)"
      />
      <ellipse
        cx="60"
        cy="68"
        rx="22"
        ry="14"
        fill="url(#moltenCore)"
        filter="url(#moltenGlow)"
        opacity="0.9"
      />
      <ellipse cx="60" cy="68" rx="22" ry="14" fill="url(#moltenCore)" />
      <circle cx="90" cy="78" r="2" fill="#F59E0B" opacity="0.7" />
    </svg>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Section header
// ────────────────────────────────────────────────────────────────────────────
function SectionHead({ icon: Icon, eyebrow, title, right, accent = C.mgmt }) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
      <div className="flex items-center gap-3">
        <div
          className="grid place-items-center"
          style={{
            width: 28,
            height: 28,
            background: `linear-gradient(135deg, ${accent}30, transparent)`,
            border: `1px solid ${accent}40`,
            color: accent,
          }}
        >
          <Icon size={14} strokeWidth={1.8} />
        </div>
        <div>
          <div
            className="text-[10px] tracking-[0.25em] uppercase"
            style={{
              color: C.textDim,
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          >
            {eyebrow}
          </div>
          <div
            className="text-sm font-semibold leading-tight"
            style={{ color: C.textPrimary, letterSpacing: "0.01em" }}
          >
            {title}
          </div>
        </div>
      </div>
      {right}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Glass surface
// ────────────────────────────────────────────────────────────────────────────
function GlassSurface({ children, accent, className = "", style = {} }) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        background: "linear-gradient(180deg, #111827 0%, #0D1420 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.4)",
        ...style,
      }}
    >
      {accent && (
        <div
          className="absolute top-0 left-0 right-0"
          style={{
            height: 1,
            background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
            opacity: 0.5,
          }}
        />
      )}
      {children}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// COMPACT KPI Card — value + sub on one row, sparkline tight underneath
// ────────────────────────────────────────────────────────────────────────────
function KpiCard({
  icon: Icon,
  label,
  value,
  sub,
  accent,
  sparkData,
  sparkKey,
}) {
  const max = sparkData ? Math.max(...sparkData.map((d) => d[sparkKey])) : 0;
  return (
    <GlassSurface accent={accent} className="px-4 py-3 overflow-hidden">
      <div
        className="absolute pointer-events-none"
        style={{
          top: -16,
          right: -16,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}25 0%, transparent 70%)`,
          filter: "blur(6px)",
        }}
      />
      <div className="relative flex items-center gap-2 mb-1">
        <Icon size={12} strokeWidth={1.8} style={{ color: accent }} />
        <div
          className="text-[9px] tracking-[0.22em] uppercase"
          style={{
            color: C.textMuted,
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontWeight: 500,
          }}
        >
          {label}
        </div>
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "1.5rem",
            fontWeight: 600,
            color: accent,
            letterSpacing: "-0.02em",
            lineHeight: 1,
            textShadow: `0 0 16px ${accent}30`,
          }}
        >
          {value}
        </div>
        {sub && (
          <div
            className="text-[10px] text-right shrink-0"
            style={{
              color: C.textMuted,
              fontFamily: "'JetBrains Mono', monospace",
              lineHeight: 1.3,
            }}
          >
            {sub}
          </div>
        )}
      </div>
      {sparkData && (
        <div className="mt-2 flex items-end gap-[2px]" style={{ height: 14 }}>
          {sparkData.map((d, i) => {
            const h = max > 0 ? (d[sparkKey] / max) * 100 : 0;
            return (
              <div
                key={i}
                className="flex-1"
                style={{
                  height: `${Math.max(h, 4)}%`,
                  background: `linear-gradient(180deg, ${accent} 0%, ${accent}40 100%)`,
                  opacity: 0.4 + h / 200,
                }}
                title={`${d.month}: ${fmtIN(d[sparkKey])}`}
              />
            );
          })}
        </div>
      )}
    </GlassSurface>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Tooltips
// ────────────────────────────────────────────────────────────────────────────
const tt = {
  background: "#0D1420",
  boxShadow: "0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
  fontFamily: "'JetBrains Mono', monospace",
  minWidth: 200,
};
function MonthlyTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const mgmt = payload.find((p) => p.dataKey === "mgmt")?.value || 0;
  const non = payload.find((p) => p.dataKey === "nonMgmt")?.value || 0;
  const total = mgmt + non;
  return (
    <div
      className="px-3 py-2 text-xs"
      style={{ ...tt, border: `1px solid ${C.mgmt}40` }}
    >
      <div style={{ color: C.textPrimary, fontWeight: 600 }}>{label}</div>
      <div className="mt-2 space-y-1">
        <div
          className="flex justify-between gap-4"
          style={{ color: C.mgmtBright }}
        >
          <span>● MGMT</span>
          <span>{fmtIN(mgmt)} min</span>
        </div>
        <div
          className="flex justify-between gap-4"
          style={{ color: C.nonMgmtBright }}
        >
          <span>● NON-MGMT</span>
          <span>{fmtIN(non)} min</span>
        </div>
        <div
          className="flex justify-between gap-4 pt-1 mt-1"
          style={{
            color: C.textPrimary,
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <span>TOTAL</span>
          <span>{fmtIN(total)} min</span>
        </div>
      </div>
    </div>
  );
}
function ProductionTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const actual = payload.find((p) => p.dataKey === "actualLM")?.value || 0;
  const lossv = payload.find((p) => p.dataKey === "prodLoss")?.value || 0;
  const opt = actual + lossv;
  return (
    <div
      className="px-3 py-2 text-xs"
      style={{ ...tt, border: `1px solid ${C.prod}40` }}
    >
      <div style={{ color: C.textPrimary, fontWeight: 600 }}>{label}</div>
      <div className="mt-2 space-y-1">
        <div
          className="flex justify-between gap-4"
          style={{ color: C.prodBright }}
        >
          <span>● ACTUAL</span>
          <span>{fmtIN(actual)} T</span>
        </div>
        <div className="flex justify-between gap-4" style={{ color: C.loss }}>
          <span>● LOSS</span>
          <span>{fmtIN(lossv)} T</span>
        </div>
        <div
          className="flex justify-between gap-4 pt-1 mt-1"
          style={{
            color: C.textPrimary,
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <span>OPTIMUM</span>
          <span>{fmtIN(opt)} T</span>
        </div>
        <div style={{ color: C.textMuted }}>
          Attainment: {fmtPct(opt ? actual / opt : 0)}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Charts
// ────────────────────────────────────────────────────────────────────────────
function MonthlyStackedBar({ data, onMonthClick }) {
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{ top: 12, right: 8, left: 0, bottom: 8 }}
        >
          <defs>
            <linearGradient id="mgmtGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.mgmtBright} stopOpacity={1} />
              <stop offset="100%" stopColor={C.mgmt} stopOpacity={0.85} />
            </linearGradient>
            <linearGradient id="nonMgmtGrad" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={C.nonMgmtBright}
                stopOpacity={0.95}
              />
              <stop offset="100%" stopColor={C.nonMgmt} stopOpacity={0.7} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="2 4"
            stroke="rgba(255,255,255,0.05)"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            stroke={C.textMuted}
            tick={{
              fontSize: 10,
              fontFamily: "'JetBrains Mono', monospace",
              fill: C.textMuted,
            }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
          />
          <YAxis
            stroke={C.textMuted}
            tick={{
              fontSize: 10,
              fontFamily: "'JetBrains Mono', monospace",
              fill: C.textMuted,
            }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
            tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v)}
          />
          <Tooltip
            content={<MonthlyTooltip />}
            cursor={{ fill: "rgba(255,255,255,0.03)" }}
          />
          <Bar
            dataKey="nonMgmt"
            stackId="a"
            fill="url(#nonMgmtGrad)"
            onClick={(d) => onMonthClick(d.month)}
            style={{ cursor: "pointer" }}
          >
            {data.map((d, i) => (
              <Cell
                key={i}
                stroke={d.isSelected ? C.nonMgmtBright : "transparent"}
                strokeWidth={d.isSelected ? 1.5 : 0}
              />
            ))}
          </Bar>
          <Bar
            dataKey="mgmt"
            stackId="a"
            fill="url(#mgmtGrad)"
            onClick={(d) => onMonthClick(d.month)}
            style={{ cursor: "pointer" }}
          >
            {data.map((d, i) => (
              <Cell
                key={i}
                stroke={d.isSelected ? C.mgmtBright : "transparent"}
                strokeWidth={d.isSelected ? 1.5 : 0}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function ProductionChart({ data, onMonthClick }) {
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <ComposedChart
          data={data}
          margin={{ top: 12, right: 8, left: 0, bottom: 8 }}
        >
          <defs>
            <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.prodBright} stopOpacity={1} />
              <stop offset="100%" stopColor={C.prod} stopOpacity={0.85} />
            </linearGradient>
            <linearGradient id="lossGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.loss} stopOpacity={0.55} />
              <stop offset="100%" stopColor={C.loss} stopOpacity={0.25} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="2 4"
            stroke="rgba(255,255,255,0.05)"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            stroke={C.textMuted}
            tick={{
              fontSize: 10,
              fontFamily: "'JetBrains Mono', monospace",
              fill: C.textMuted,
            }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
          />
          <YAxis
            stroke={C.textMuted}
            tick={{
              fontSize: 10,
              fontFamily: "'JetBrains Mono', monospace",
              fill: C.textMuted,
            }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
            tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v)}
          />
          <Tooltip
            content={<ProductionTooltip />}
            cursor={{ fill: "rgba(255,255,255,0.03)" }}
          />
          <Bar
            dataKey="actualLM"
            stackId="b"
            fill="url(#prodGrad)"
            onClick={(d) => onMonthClick(d.month)}
            style={{ cursor: "pointer" }}
          >
            {data.map((d, i) => (
              <Cell
                key={i}
                stroke={d.isSelected ? C.prodBright : "transparent"}
                strokeWidth={d.isSelected ? 1.5 : 0}
              />
            ))}
          </Bar>
          <Bar
            dataKey="prodLoss"
            stackId="b"
            fill="url(#lossGrad)"
            onClick={(d) => onMonthClick(d.month)}
            style={{ cursor: "pointer" }}
          >
            {data.map((d, i) => (
              <Cell
                key={i}
                stroke={d.isSelected ? C.loss : "transparent"}
                strokeWidth={d.isSelected ? 1 : 0}
              />
            ))}
          </Bar>
          <Line
            type="monotone"
            dataKey="optLM"
            stroke="rgba(255,255,255,0.4)"
            strokeDasharray="4 3"
            strokeWidth={1.5}
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Production attainment ring (semi-circular gauge)
// ────────────────────────────────────────────────────────────────────────────
function AttainmentGauge({ attainment }) {
  const pct = Math.max(0, Math.min(1, attainment));
  const r = 70,
    cx = 90,
    cy = 90;
  // Top semicircle from (cx-r, cy) → (cx+r, cy), passing through (cx, cy-r).
  // SVG y-axis points down, so we subtract r*sin to go above center.
  // Sweep flag 0 = counter-clockwise = visually via the TOP in SVG.
  const angle = Math.PI * (1 - pct);
  const x1 = cx - r,
    y1 = cy;
  const x2 = cx + r * Math.cos(angle);
  const y2 = cy - r * Math.sin(angle);
  const trackEndX = cx + r,
    trackEndY = cy;
  return (
    <svg viewBox="0 0 180 110" width="100%" height="110">
      <defs>
        <linearGradient id="gaugeGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={C.loss} />
          <stop offset="60%" stopColor={C.mgmt} />
          <stop offset="100%" stopColor={C.prodBright} />
        </linearGradient>
      </defs>
      <path
        d={`M ${x1} ${y1} A ${r} ${r} 0 0 0 ${trackEndX} ${trackEndY}`}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d={`M ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2}`}
        fill="none"
        stroke="url(#gaugeGrad)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <text
        x="90"
        y="78"
        textAnchor="middle"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 24,
          fontWeight: 600,
          fill: C.textPrimary,
          letterSpacing: "-0.02em",
        }}
      >
        {(pct * 100).toFixed(1)}%
      </text>
      <text
        x="90"
        y="96"
        textAnchor="middle"
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: 9,
          letterSpacing: "0.2em",
          fill: C.textDim,
        }}
      >
        ATTAINMENT
      </text>
    </svg>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// EAF cards
// ────────────────────────────────────────────────────────────────────────────
function EafCards({ data, onEafClick }) {
  const max = Math.max(...data.map((d) => d.total), 1);
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {data.map((e) => {
        const pct = (e.total / max) * 100;
        const mgmtPct = e.total > 0 ? (e.mgmt / e.total) * 100 : 0;
        return (
          <button
            key={e.eaf}
            onClick={() => onEafClick(e.eaf)}
            className="text-left transition-all relative overflow-hidden p-3"
            style={{
              background: "linear-gradient(180deg, #111827 0%, #0D1420 100%)",
              border: e.isSelected
                ? `1px solid ${C.mgmt}80`
                : "1px solid rgba(255,255,255,0.06)",
              boxShadow: e.isSelected
                ? `inset 0 1px 0 ${C.mgmt}40, 0 0 20px ${C.mgmtGlow}`
                : "inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span
                className="text-[11px] tracking-[0.18em] uppercase font-semibold"
                style={{
                  color: C.textPrimary,
                  fontFamily: "'IBM Plex Sans', sans-serif",
                }}
              >
                {e.eaf}
              </span>
              <Flame
                size={11}
                style={{ color: C.mgmtBright, opacity: e.isSelected ? 1 : 0.4 }}
              />
            </div>
            <div className="flex items-baseline justify-between">
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  color: C.textPrimary,
                  letterSpacing: "-0.01em",
                }}
              >
                {fmtIN(e.total)}
              </div>
              <div
                className="text-[10px]"
                style={{
                  color: C.textMuted,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {fmtPct(mgmtPct / 100, 0)} mgmt
              </div>
            </div>
            <div
              className="relative mt-2 overflow-hidden"
              style={{ height: 3, background: "rgba(255,255,255,0.05)" }}
            >
              <div
                className="absolute inset-y-0 left-0 flex"
                style={{ width: `${pct}%` }}
              >
                <div
                  style={{
                    width: `${100 - mgmtPct}%`,
                    background: C.nonMgmt,
                    opacity: 0.85,
                  }}
                />
                <div style={{ width: `${mgmtPct}%`, background: C.mgmt }} />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Donut chart
// ────────────────────────────────────────────────────────────────────────────
function ActiveShape({
  cx,
  cy,
  innerRadius,
  outerRadius,
  startAngle,
  endAngle,
  fill,
}) {
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 5}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={outerRadius + 7}
        outerRadius={outerRadius + 9}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        opacity={0.4}
      />
    </g>
  );
}
function AgencyDonut({ agencies, selectedAgency, onSelect }) {
  const [activeIdx, setActiveIdx] = useState(null);
  const total = agencies.reduce((s, a) => s + a.totalMin, 0);
  const data = agencies.map((a, i) => ({
    name: a.agency.replace(/_/g, " "),
    rawAgency: a.agency,
    value: a.totalMin,
    color: C.agencyPalette[i % C.agencyPalette.length],
  }));
  const focus =
    activeIdx != null
      ? data[activeIdx]
      : selectedAgency
      ? data.find((d) => d.rawAgency === selectedAgency)
      : null;
  return (
    <div className="relative">
      <div style={{ width: "100%", height: 260 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={64}
              outerRadius={100}
              paddingAngle={1.5}
              startAngle={90}
              endAngle={-270}
              activeIndex={activeIdx ?? -1}
              activeShape={ActiveShape}
              onMouseEnter={(_, i) => setActiveIdx(i)}
              onMouseLeave={() => setActiveIdx(null)}
              onClick={(d) =>
                onSelect(selectedAgency === d.rawAgency ? null : d.rawAgency)
              }
              style={{ cursor: "pointer", outline: "none" }}
            >
              {data.map((d, i) => {
                const isSel = d.rawAgency === selectedAgency;
                return (
                  <Cell
                    key={i}
                    fill={d.color}
                    stroke={isSel ? "#FFFFFF" : C.voidDeep}
                    strokeWidth={isSel ? 2 : 1}
                    opacity={selectedAgency && !isSel ? 0.4 : 1}
                  />
                );
              })}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        {focus ? (
          <>
            <div
              className="text-[9px] tracking-[0.2em] uppercase text-center px-4"
              style={{
                color: C.textDim,
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
            >
              {focus.rawAgency.replace(/_/g, " ")}
            </div>
            <div
              className="text-lg font-semibold mt-1"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: C.textPrimary,
                textShadow: `0 0 16px ${focus.color}50`,
              }}
            >
              {fmtIN(focus.value)}
            </div>
            <div
              className="text-[10px] mt-0.5"
              style={{
                color: focus.color,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {fmtPct(focus.value / total, 1)} of total
            </div>
          </>
        ) : (
          <>
            <div
              className="text-[9px] tracking-[0.2em] uppercase"
              style={{
                color: C.textDim,
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
            >
              Total Delay
            </div>
            <div
              className="text-xl font-semibold mt-1"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: C.textPrimary,
                letterSpacing: "-0.02em",
              }}
            >
              {fmtIN(total)}
            </div>
            <div
              className="text-[10px] mt-0.5"
              style={{
                color: C.textMuted,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              MIN · {agencies.length} agencies
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Compact agency heat list
// ────────────────────────────────────────────────────────────────────────────
function AgencyHeatList({ agencies, selectedAgency, onSelect }) {
  const max = Math.max(...agencies.map((a) => a.totalMin), 1);
  return (
    <div className="space-y-1">
      {agencies.map((a, i) => {
        const isSel = selectedAgency === a.agency;
        const mgmtPct = a.totalMin > 0 ? a.mgmtMin / a.totalMin : 0;
        const widthPct = (a.totalMin / max) * 100;
        const color = C.agencyPalette[i % C.agencyPalette.length];
        return (
          <button
            key={a.agency}
            onClick={() => onSelect(isSel ? null : a.agency)}
            className="w-full text-left transition-all relative px-3 py-1.5 group"
            style={{
              background: isSel
                ? "linear-gradient(90deg, rgba(245,158,11,0.10), rgba(245,158,11,0.02))"
                : "transparent",
              borderLeft: isSel
                ? `2px solid ${color}`
                : "2px solid transparent",
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-1.5 h-1.5 shrink-0"
                  style={{
                    background: color,
                    boxShadow: isSel ? `0 0 8px ${color}` : "none",
                  }}
                />
                <span
                  className="text-[11px] uppercase tracking-wider truncate"
                  style={{
                    color: isSel ? C.textPrimary : C.textSecondary,
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    fontWeight: isSel ? 600 : 500,
                  }}
                >
                  {a.agency.replace(/_/g, " ")}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className="text-[10px]"
                  style={{
                    color: C.textMuted,
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {fmtIN(a.totalMin)}
                </span>
                <ChevronRight
                  size={10}
                  style={{
                    color: isSel ? C.mgmt : C.textDim,
                    transform: isSel ? "rotate(90deg)" : "none",
                    transition: "transform 0.2s",
                  }}
                />
              </div>
            </div>
            <div
              className="relative h-[3px] overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)" }}
            >
              <div
                className="absolute inset-y-0 left-0 flex"
                style={{ width: `${widthPct}%` }}
              >
                <div
                  style={{
                    width: `${(1 - mgmtPct) * 100}%`,
                    background: color,
                    opacity: 0.7,
                  }}
                />
                <div
                  style={{ width: `${mgmtPct * 100}%`, background: C.mgmt }}
                />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Code drill-down — only renders when an agency is selected
// ────────────────────────────────────────────────────────────────────────────
function CodeDrillDown({ codes, agency, onClose }) {
  const total = codes.reduce((s, c) => s + c.minutes, 0);
  return (
    <GlassSurface accent={C.mgmt} className="overflow-hidden">
      <div
        className="px-4 py-2.5 flex items-center justify-between"
        style={{
          background: "rgba(245,158,11,0.06)",
          borderBottom: "1px solid rgba(245,158,11,0.15)",
        }}
      >
        <div className="flex items-center gap-2">
          <Pickaxe size={14} style={{ color: C.mgmtBright }} />
          <div>
            <span
              className="text-[10px] tracking-[0.22em] uppercase mr-2"
              style={{
                color: C.mgmtBright,
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
            >
              Drilling
            </span>
            <span
              className="text-sm font-semibold"
              style={{
                color: C.textPrimary,
                fontFamily: "'IBM Plex Sans', sans-serif",
                letterSpacing: "0.04em",
              }}
            >
              {agency.replace(/_/g, " ").toUpperCase()}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div
            className="text-right text-[11px]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <div style={{ color: C.textPrimary, fontWeight: 600 }}>
              {fmtIN(total)} min
            </div>
            <div style={{ color: C.textDim, fontSize: 10 }}>
              {codes.length} codes
            </div>
          </div>
          <button
            onClick={onClose}
            className="grid place-items-center transition-colors"
            style={{
              width: 24,
              height: 24,
              background: "rgba(255,255,255,0.05)",
              color: C.textMuted,
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <X size={12} />
          </button>
        </div>
      </div>
      <div className="overflow-y-auto" style={{ maxHeight: 320 }}>
        <table
          className="w-full text-xs"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          <thead>
            <tr
              className="text-left text-[10px] uppercase tracking-wider"
              style={{
                color: C.textMuted,
                position: "sticky",
                top: 0,
                background: "#0D1420",
              }}
            >
              <th className="px-4 py-2 font-medium">Delay Code</th>
              <th className="px-2 py-2 font-medium" style={{ width: 56 }}>
                Cat
              </th>
              <th
                className="px-2 py-2 font-medium text-right"
                style={{ width: 60 }}
              >
                Freq
              </th>
              <th
                className="px-2 py-2 font-medium text-right"
                style={{ width: 80 }}
              >
                Min
              </th>
              <th
                className="px-2 py-2 font-medium text-right"
                style={{ width: 70 }}
              >
                Share
              </th>
              <th
                className="px-4 py-2 font-medium text-right"
                style={{ width: 100 }}
              >
                INR Loss
              </th>
            </tr>
          </thead>
          <tbody>
            {codes.map((c, i) => (
              <tr
                key={i}
                className="hover:bg-white/[0.03] transition-colors"
                style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
              >
                <td
                  className="px-4 py-1.5 truncate"
                  style={{ color: C.textPrimary, maxWidth: 240 }}
                  title={c.code}
                >
                  {c.code}
                </td>
                <td className="px-2 py-1.5">
                  <span
                    className="inline-block px-1.5 py-0.5 text-[9px] uppercase tracking-wider"
                    style={{
                      color: c.isMgmt ? C.mgmtBright : C.nonMgmtBright,
                      background: c.isMgmt
                        ? "rgba(245,158,11,0.10)"
                        : "rgba(34,211,238,0.08)",
                      border: `1px solid ${c.isMgmt ? C.mgmt : C.nonMgmt}40`,
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {c.isMgmt ? "MGMT" : "NON"}
                  </span>
                </td>
                <td
                  className="px-2 py-1.5 text-right"
                  style={{ color: C.textMuted }}
                >
                  {fmtIN(c.freq)}
                </td>
                <td
                  className="px-2 py-1.5 text-right"
                  style={{ color: C.textPrimary, fontWeight: 500 }}
                >
                  {fmtIN(c.minutes)}
                </td>
                <td
                  className="px-2 py-1.5 text-right"
                  style={{ color: C.textMuted }}
                >
                  {fmtPct(total ? c.minutes / total : 0, 1)}
                </td>
                <td
                  className="px-4 py-1.5 text-right"
                  style={{ color: c.isMgmt ? C.mgmtBright : C.textPrimary }}
                >
                  ₹{fmtCr(c.inr)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassSurface>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Process Flow
// ────────────────────────────────────────────────────────────────────────────
function ProcessFlow({ totals }) {
  return (
    <svg viewBox="0 0 1200 280" className="w-full" style={{ display: "block" }}>
      <defs>
        <linearGradient id="flowMgmt" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={C.mgmt} />
          <stop offset="100%" stopColor={C.mgmtBright} />
        </linearGradient>
        <linearGradient id="flowNon" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={C.nonMgmt} />
          <stop offset="100%" stopColor={C.nonMgmtBright} />
        </linearGradient>
        <marker
          id="arrowMgmt"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 Z" fill={C.mgmtBright} />
        </marker>
        <marker
          id="arrowNon"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 Z" fill={C.nonMgmtBright} />
        </marker>
        <marker
          id="arrowNeutral"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 Z" fill={C.textMuted} />
        </marker>
      </defs>
      <FlowNode
        x={40}
        y={100}
        w={180}
        h={80}
        label="DELAY OCCURRENCE"
        sub="Shop floor event"
        accent={C.danger}
      />
      <FlowNode
        x={290}
        y={100}
        w={200}
        h={80}
        label="AGENCY / CODE"
        sub="11 agencies · 168 codes"
        accent={C.textMuted}
      />
      <FlowNode
        x={560}
        y={30}
        w={200}
        h={70}
        label="MANAGEMENT"
        sub={`${fmtIN(totals.mgmtDelay)} min · ${fmtPct(
          totals.mgmtDelay / totals.totalDelay,
          1
        )}`}
        accent={C.mgmt}
      />
      <FlowNode
        x={560}
        y={180}
        w={200}
        h={70}
        label="NON-MANAGEMENT"
        sub={`${fmtIN(totals.nonMgmtDelay)} min · ${fmtPct(
          totals.nonMgmtDelay / totals.totalDelay,
          1
        )}`}
        accent={C.nonMgmt}
      />
      <FlowNode
        x={830}
        y={100}
        w={330}
        h={80}
        label="FINANCIAL IMPACT"
        sub={`Eff Loss ₹${fmtCr(totals.effLossINR)} · Mgmt ₹${fmtCr(
          totals.mgmtLossINR
        )}`}
        accent={C.success}
        emphasize
      />
      <FlowArrow
        x1={220}
        y1={140}
        x2={290}
        y2={140}
        stroke={C.textMuted}
        markerId="arrowNeutral"
      />
      <FlowArrow
        x1={490}
        y1={140}
        x2={560}
        y2={65}
        stroke="url(#flowMgmt)"
        markerId="arrowMgmt"
      />
      <FlowArrow
        x1={490}
        y1={140}
        x2={560}
        y2={215}
        stroke="url(#flowNon)"
        markerId="arrowNon"
      />
      <FlowArrow
        x1={760}
        y1={65}
        x2={830}
        y2={130}
        stroke="url(#flowMgmt)"
        markerId="arrowMgmt"
      />
      <FlowArrow
        x1={760}
        y1={215}
        x2={830}
        y2={150}
        stroke="url(#flowNon)"
        markerId="arrowNon"
      />
      <FlowStageLabel x={130} y={220} text="① OCCURRENCE" />
      <FlowStageLabel x={390} y={220} text="② ATTRIBUTION" />
      <FlowStageLabel x={660} y={270} text="③ CATEGORIZATION" />
      <FlowStageLabel x={995} y={220} text="④ FINANCIAL IMPACT" />
    </svg>
  );
}
function FlowNode({ x, y, w, h, label, sub, accent, emphasize = false }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={emphasize ? "rgba(16,185,129,0.06)" : "rgba(20,28,42,0.4)"}
        stroke={accent}
        strokeWidth={emphasize ? 1.5 : 1}
      />
      <rect x={x} y={y} width={w} height={2} fill={accent} />
      <text
        x={x + w / 2}
        y={y + 32}
        textAnchor="middle"
        style={{
          fontFamily: "'IBM Plex Sans', sans-serif",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.08em",
        }}
        fill={C.textPrimary}
      >
        {label}
      </text>
      <text
        x={x + w / 2}
        y={y + 54}
        textAnchor="middle"
        style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5 }}
        fill={accent}
      >
        {sub}
      </text>
    </g>
  );
}
function FlowArrow({ x1, y1, x2, y2, stroke, markerId }) {
  const midX = (x1 + x2) / 2;
  return (
    <path
      d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
      fill="none"
      stroke={stroke}
      strokeWidth={1.6}
      markerEnd={`url(#${markerId})`}
    />
  );
}
function FlowStageLabel({ x, y, text }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      style={{
        fontFamily: "'IBM Plex Sans', sans-serif",
        fontSize: 9,
        letterSpacing: "0.2em",
        fontWeight: 600,
      }}
      fill={C.textDim}
    >
      {text}
    </text>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Filter pills
// ────────────────────────────────────────────────────────────────────────────
function FilterGroup({ label, options, value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="text-[10px] tracking-[0.22em] uppercase"
        style={{
          color: C.textMuted,
          fontFamily: "'IBM Plex Sans', sans-serif",
        }}
      >
        {label}
      </span>
      <div
        className="flex"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {options.map((opt, i) => {
          const sel = value === opt;
          return (
            <button
              key={opt}
              onClick={() => onChange(opt)}
              className="px-2.5 py-1 text-[11px] transition-all"
              style={{
                background: sel ? `${C.mgmt}20` : "transparent",
                color: sel ? C.mgmtBright : C.textMuted,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: sel ? 600 : 400,
                borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none",
                boxShadow: sel ? `inset 0 1px 0 ${C.mgmt}30` : "none",
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Live time clock
// ────────────────────────────────────────────────────────────────────────────
function LiveClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const timeStr = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const dateStr = now.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
  return (
    <div
      className="flex items-center gap-2 px-3 py-1"
      style={{
        background: "rgba(16,185,129,0.06)",
        border: "1px solid rgba(16,185,129,0.20)",
      }}
    >
      <Activity
        size={11}
        style={{ color: C.success, animation: "flicker 2s infinite" }}
      />
      <div className="flex flex-col leading-tight">
        <span
          className="text-[10px] tracking-[0.18em]"
          style={{
            color: C.success,
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 600,
          }}
        >
          {timeStr}
        </span>
        <span
          className="text-[8px] tracking-[0.15em] uppercase"
          style={{
            color: C.textDim,
            fontFamily: "'IBM Plex Sans', sans-serif",
          }}
        >
          {dateStr} · LIVE
        </span>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Scope chip
// ────────────────────────────────────────────────────────────────────────────
function ScopeChip({ value, active, accent }) {
  return (
    <span
      className="text-[11px] px-2 py-0.5"
      style={{
        color: active ? accent || C.textPrimary : C.textMuted,
        background: active
          ? accent
            ? `${accent}15`
            : "rgba(255,255,255,0.04)"
          : "transparent",
        border: `1px solid ${
          active
            ? accent
              ? accent
              : "rgba(255,255,255,0.1)"
            : "rgba(255,255,255,0.05)"
        }`,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {value}
    </span>
  );
}
function LegendDot({ color, label }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[10px]"
      style={{ color: C.textMuted, fontFamily: "'IBM Plex Sans', sans-serif" }}
    >
      <span
        className="w-2 h-2"
        style={{ background: color, boxShadow: `0 0 6px ${color}80` }}
      />
      <span className="tracking-wider uppercase">{label}</span>
    </span>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Main Dashboard
// ────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [month, setMonth] = useState("All");
  const [eaf, setEaf] = useState("All");
  const [agency, setAgency] = useState(null);

  const agg = useMemo(() => aggregate(DATASET, month, eaf), [month, eaf]);
  const codes = useMemo(
    () => getCodes(DATASET, month, eaf, agency),
    [month, eaf, agency]
  );

  const validAgency = useMemo(() => {
    if (!agency) return null;
    return agg.agencyList.some((a) => a.agency === agency) ? agency : null;
  }, [agency, agg.agencyList]);

  const monthOptions = ["All", ...DATASET.months];
  const eafOptions = ["All", ...DATASET.eafs];

  return (
    <div
      className="min-h-screen w-full relative"
      style={{
        background: `
             radial-gradient(900px 500px at 12% 5%, rgba(34,211,238,0.09) 0%, transparent 55%),
             radial-gradient(800px 600px at 95% 8%, rgba(245,158,11,0.09) 0%, transparent 55%),
             radial-gradient(1000px 600px at 50% 95%, rgba(245,158,11,0.06) 0%, transparent 55%),
             radial-gradient(600px 400px at 0% 60%, rgba(99,102,241,0.05) 0%, transparent 50%),
             #02030A`,
        color: C.textPrimary,
        fontFamily: "'IBM Plex Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        html, body { background: #02030A !important; margin: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0D1420; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
        @keyframes flicker { 0%, 100% { opacity: 0.9; } 50% { opacity: 1; } }
        @keyframes pulse-glow { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.8; } }
      `}</style>

      {/* Header */}
      <header
        className="sticky top-0 z-30"
        style={{
          background: "#050810",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.6)",
        }}
      >
        <div className="max-w-[1480px] mx-auto px-6 py-3 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <FurnaceIllustration size={42} />
                <div
                  className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full"
                  style={{
                    background: C.success,
                    boxShadow: `0 0 12px ${C.success}, 0 0 4px ${C.success}`,
                    animation: "pulse-glow 2s infinite",
                  }}
                />
              </div>
              <div>
                <div
                  className="text-[10px] tracking-[0.3em] uppercase"
                  style={{ color: C.textMuted }}
                >
                  Steel Melting Shop · Command
                </div>
                <div
                  className="text-base font-semibold tracking-wide"
                  style={{ color: C.textPrimary }}
                >
                  EAF Delay & Efficiency Console
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <LiveClock />
            <FilterGroup
              label="Month"
              options={monthOptions}
              value={month}
              onChange={setMonth}
            />
            <FilterGroup
              label="EAF"
              options={eafOptions}
              value={eaf}
              onChange={setEaf}
            />
            <button
              onClick={() => {
                setMonth("All");
                setEaf("All");
                setAgency(null);
              }}
              className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 transition-colors"
              style={{
                color: C.textMuted,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <RotateCcw size={10} />
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1480px] mx-auto px-6 py-6 space-y-7 relative">
        {/* Active scope */}
        <div className="flex items-center gap-3 flex-wrap">
          <Filter size={11} style={{ color: C.textDim }} />
          <span
            className="text-[10px] tracking-[0.22em] uppercase"
            style={{ color: C.textDim }}
          >
            Active Scope
          </span>
          <ScopeChip
            value={month === "All" ? "All Months" : month}
            active={month !== "All"}
          />
          <ScopeChip
            value={eaf === "All" ? "All EAFs" : eaf}
            active={eaf !== "All"}
          />
          {validAgency && (
            <ScopeChip
              value={validAgency.replace(/_/g, " ")}
              active
              accent={C.mgmt}
            />
          )}
        </div>

        {/* Compact KPI cards */}
        <section>
          <SectionHead
            icon={Gauge}
            eyebrow="Key Indicators"
            title="Performance Snapshot"
            accent={C.mgmt}
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <KpiCard
              icon={Clock}
              label="Total Delay"
              value={fmtIN(agg.totalDelay)}
              sub="MIN"
              accent={C.textPrimary}
              sparkData={agg.monthlyChart}
              sparkKey="total"
            />
            <KpiCard
              icon={AlertTriangle}
              label="Management Loss"
              value={fmtPct(agg.mgmtPct, 2)}
              sub={`${fmtIN(agg.mgmtDelay)} MIN`}
              accent={C.mgmtBright}
              sparkData={agg.monthlyChart}
              sparkKey="mgmt"
            />
            <KpiCard
              icon={IndianRupee}
              label="Total Financial Impact"
              value={`₹${fmtCr(agg.effLossINR)}`}
              sub="ALL DELAYS"
              accent={C.nonMgmtBright}
              sparkData={agg.monthlyChart}
              sparkKey="total"
            />
            <KpiCard
              icon={TrendingDown}
              label="Mgmt Financial Loss"
              value={`₹${fmtCr(agg.mgmtLossINR)}`}
              sub="ADDRESSABLE"
              accent={C.mgmt}
              sparkData={agg.monthlyChart}
              sparkKey="mgmt"
            />
          </div>
        </section>

        {/* Production Output — NEW SECTION */}
        <section>
          <SectionHead
            icon={Package}
            eyebrow="Production Output"
            title="Liquid Metal · Actual vs Optimum"
            accent={C.prodBright}
            right={
              <div className="flex items-center gap-3">
                <LegendDot color={C.prodBright} label="Actual LM" />
                <LegendDot color={C.loss} label="Production Loss" />
                <LegendDot
                  color="rgba(255,255,255,0.5)"
                  label="Optimum (target)"
                />
              </div>
            }
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {/* Attainment + numbers card */}
            <GlassSurface accent={C.prodBright} className="lg:col-span-4 p-4">
              <div
                className="text-[10px] tracking-[0.22em] uppercase mb-1"
                style={{ color: C.textMuted }}
              >
                Attainment Ratio
              </div>
              <AttainmentGauge attainment={agg.attainment} />
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div>
                  <div
                    className="text-[9px] tracking-[0.2em] uppercase"
                    style={{ color: C.textDim }}
                  >
                    Actual
                  </div>
                  <div
                    className="text-sm font-semibold mt-0.5"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: C.prodBright,
                    }}
                  >
                    {fmtLT(agg.actualLM)}
                  </div>
                </div>
                <div>
                  <div
                    className="text-[9px] tracking-[0.2em] uppercase"
                    style={{ color: C.textDim }}
                  >
                    Optimum
                  </div>
                  <div
                    className="text-sm font-semibold mt-0.5"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: C.textPrimary,
                    }}
                  >
                    {fmtLT(agg.optLM)}
                  </div>
                </div>
                <div>
                  <div
                    className="text-[9px] tracking-[0.2em] uppercase"
                    style={{ color: C.textDim }}
                  >
                    Loss
                  </div>
                  <div
                    className="text-sm font-semibold mt-0.5"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: C.loss,
                    }}
                  >
                    {fmtLT(agg.prodLoss)}
                  </div>
                </div>
              </div>
            </GlassSurface>
            {/* Monthly production chart */}
            <GlassSurface accent={C.prodBright} className="lg:col-span-8 p-3">
              <ProductionChart
                data={agg.productionChart}
                onMonthClick={(m) => setMonth(month === m ? "All" : m)}
              />
            </GlassSurface>
          </div>
        </section>

        {/* Time series + EAF cards */}
        <section>
          <SectionHead
            icon={Activity}
            eyebrow="Time Series"
            title="Delay Composition · Mgmt vs Non-Mgmt"
            accent={C.nonMgmt}
            right={
              <div className="flex items-center gap-3">
                <LegendDot color={C.mgmtBright} label="Management" />
                <LegendDot color={C.nonMgmtBright} label="Non-Management" />
              </div>
            }
          />
          <GlassSurface accent={C.nonMgmt} className="p-3 mb-3">
            <MonthlyStackedBar
              data={agg.monthlyChart}
              onMonthClick={(m) => setMonth(month === m ? "All" : m)}
            />
          </GlassSurface>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Flame size={11} style={{ color: C.mgmt }} />
              <span
                className="text-[10px] tracking-[0.22em] uppercase"
                style={{ color: C.textMuted }}
              >
                Per-Furnace · {month === "All" ? "Annual" : month}
              </span>
            </div>
            <span
              className="text-[10px]"
              style={{
                color: C.textDim,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              Click to filter
            </span>
          </div>
          <EafCards
            data={agg.eafChart}
            onEafClick={(e) => setEaf(eaf === e ? "All" : e)}
          />
        </section>

        {/* Agency hierarchy — COMPACT: donut + list side by side; code table only when selected */}
        <section>
          <SectionHead
            icon={Layers}
            eyebrow="Hierarchy ⇣"
            title="Agency Attribution & Drill-down"
            accent={C.mgmt}
            right={
              <span
                className="text-[10px]"
                style={{
                  color: C.textDim,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {agg.agencyList.length} agencies · click to drill
              </span>
            }
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <GlassSurface accent={C.mgmt} className="lg:col-span-5 p-3">
              <div
                className="text-[10px] tracking-[0.22em] uppercase mb-2 px-1"
                style={{ color: C.textMuted }}
              >
                Distribution
              </div>
              <AgencyDonut
                agencies={agg.agencyList}
                selectedAgency={validAgency}
                onSelect={setAgency}
              />
            </GlassSurface>
            <GlassSurface accent={C.mgmt} className="lg:col-span-7 p-3">
              <div
                className="text-[10px] tracking-[0.22em] uppercase mb-2 px-1"
                style={{ color: C.textMuted }}
              >
                Ranked List
              </div>
              <AgencyHeatList
                agencies={agg.agencyList}
                selectedAgency={agency}
                onSelect={setAgency}
              />
            </GlassSurface>
          </div>
          {agency && (
            <div className="mt-3">
              <CodeDrillDown
                codes={codes}
                agency={agency}
                onClose={() => setAgency(null)}
              />
            </div>
          )}
        </section>

        {/* Process Flow */}
        <section>
          <SectionHead
            icon={Workflow}
            eyebrow="Pipeline"
            title="Delay Attribution → Financial Impact"
            accent={C.success}
            right={
              <span
                className="text-[10px] tracking-[0.22em] uppercase"
                style={{ color: C.textDim }}
              >
                4 stages · Reactive
              </span>
            }
          />
          <GlassSurface accent={C.success} className="p-3">
            <ProcessFlow
              totals={{
                totalDelay: agg.totalDelay,
                mgmtDelay: agg.mgmtDelay,
                nonMgmtDelay: agg.nonMgmtDelay,
                effLossINR: agg.effLossINR,
                mgmtLossINR: agg.mgmtLossINR,
              }}
            />
          </GlassSurface>
        </section>

        <footer
          className="flex items-center justify-between flex-wrap gap-2 pt-3"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            color: C.textDim,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
          }}
        >
          <div className="flex items-center gap-3 flex-wrap">
            <Factory size={11} />
            <span>Σ TOTAL = {fmtIN(DATASET.totals.totalDelay)} min</span>
            <span style={{ color: C.textFaint }}>·</span>
            <span>Σ MGMT = {fmtIN(DATASET.totals.mgmtDelay)} min</span>
            <span style={{ color: C.textFaint }}>·</span>
            <span>Σ EFF LOSS = ₹{fmtCr(DATASET.totals.effLossINR)}</span>
            <span style={{ color: C.textFaint }}>·</span>
            <span>ACTUAL LM = {fmtLT(DATASET.totals.actualLM)}</span>
          </div>
          <span>
            Sources: EAF Delay · Mgmt Loss · SMS Production Efficiency
          </span>
        </footer>
      </main>
    </div>
  );
}
