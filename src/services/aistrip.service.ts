import { Injectable } from '@angular/core';
import { Airstrip } from '../models/airstrip';
import { of, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AirstripService {
  private airstrips: Array<Airstrip> = [
    {
      abbreviation: 'WAJM',
      name: 'Wajir Military',
    },
    {
      abbreviation: 'AALI',
      name: 'Al Ali',
    },
    {
      abbreviation: 'ABA',
      name: 'Aba',
    },
    {
      abbreviation: 'ABAND',
      name: 'Abeam ARU : NBI-DOD',
    },
    {
      abbreviation: 'ABDDT',
      name: 'Abeam DOD : DAR-TAB',
    },
    {
      abbreviation: 'ABDU',
      name: 'Abduwaq',
    },
    {
      abbreviation: 'ABECHE',
      name: 'ABECHE',
    },
    {
      abbreviation: 'ABKDN',
      name: 'Abeam KILI : DAR-NBI',
    },
    {
      abbreviation: 'ABLOV',
      name: 'Ablov',
    },
    {
      abbreviation: 'ABTDK',
      name: 'Abeam TAB : DOD-KIG',
    },
    {
      abbreviation: 'ABUR',
      name: 'Aburoc',
    },
    {
      abbreviation: 'ABWO',
      name: 'Abwong',
    },
    {
      abbreviation: 'ADDIS',
      name: 'Addis Ababa- Bole Int',
    },
    {
      abbreviation: 'ADI',
      name: 'Adi',
    },
    {
      abbreviation: 'ADIO',
      name: 'Adior',
    },
    {
      abbreviation: 'ADJU',
      name: 'Adjumani',
    },
    {
      abbreviation: 'ADS',
      name: 'ADS',
    },
    {
      abbreviation: 'AFMA',
      name: 'Afmadow',
    },
    {
      abbreviation: 'AGAN',
      name: 'Agangrial',
    },
    {
      abbreviation: 'AKAK',
      name: 'Akak',
    },
    {
      abbreviation: 'AKBO',
      name: 'Akobo overhead',
    },
    {
      abbreviation: 'AKBON',
      name: 'AKBON',
    },
    {
      abbreviation: 'AKON',
      name: 'Akon',
    },
    {
      abbreviation: 'AKOT',
      name: 'Akot',
    },
    {
      abbreviation: 'AKUE',
      name: 'Akuem',
    },
    {
      abbreviation: 'ALAL',
      name: 'Alale',
    },
    {
      abbreviation: 'ALEK',
      name: 'Alek New',
    },
    {
      abbreviation: 'ALIE',
      name: 'Aliep North',
    },
    {
      abbreviation: 'ALKON',
      name: 'ALKON',
    },
    {
      abbreviation: 'ALSAR',
      name: 'ALSAR',
    },
    {
      abbreviation: 'ALTIN',
      name: 'ALTIN',
    },
    {
      abbreviation: 'ALUR',
      name: 'Alur',
    },
    {
      abbreviation: 'ANKO',
      name: 'Ankole',
    },
    {
      abbreviation: 'ANTA',
      name: 'Antenna ARUSHA',
    },
    {
      abbreviation: 'ANTANA',
      name: 'Antananarivo',
    },
    {
      abbreviation: 'ANTAX',
      name: 'Antax',
    },
    {
      abbreviation: 'ANTD',
      name: 'Antenna DODOMA',
    },
    {
      abbreviation: 'APLOG',
      name: 'RPt FIR NBI - KIGALI',
    },
    {
      abbreviation: 'APNAD',
      name: 'APNAD',
    },
    {
      abbreviation: 'APOXO',
      name: 'APOXO',
    },
    {
      abbreviation: 'ARU',
      name: 'Aru',
    },
    {
      abbreviation: 'ARSI',
      name: 'Arsim',
    },
    {
      abbreviation: 'ARUS',
      name: 'ARUSHA',
    },
    {
      abbreviation: 'ARUA',
      name: 'Arua',
    },
    {
      abbreviation: 'ASEKA',
      name: 'ASEKA',
    },
    {
      abbreviation: 'ATAR',
      name: 'Atar',
    },
    {
      abbreviation: 'ATHI',
      name: 'Athidhwey',
    },
    {
      abbreviation: 'ATUDO',
      name: 'RPt  N OF MWA',
    },
    {
      abbreviation: 'ATUGA',
      name: 'ATUGA',
    },
    {
      abbreviation: 'AUNG',
      name: 'Aungba',
    },
    {
      abbreviation: 'AUZI',
      name: 'Auzi',
    },
    {
      abbreviation: 'AVITA',
      name: 'RPt DAR TMA - TAB',
    },
    {
      abbreviation: 'AVITU',
      name: 'Avitu',
    },
    {
      abbreviation: 'AWEI',
      name: 'Aweil',
    },
    {
      abbreviation: 'AYON',
      name: 'Ayod New',
    },
    {
      abbreviation: 'BAAU',
      name: 'Baau',
    },
    {
      abbreviation: 'BAG',
      name: 'Bagamoyo',
    },
    {
      abbreviation: 'BAID',
      name: 'Baidoa',
    },
    {
      abbreviation: 'BALE',
      name: 'Balesa',
    },
    {
      abbreviation: 'FEFF',
      name: "Bangui M'Poko",
    },
    {
      abbreviation: 'BAR',
      name: 'BARIADI',
    },
    {
      abbreviation: 'BARA',
      name: 'Baragoi',
    },
    {
      abbreviation: 'BAS',
      name: 'BASOTU',
    },
    {
      abbreviation: 'BEH',
      name: 'BEHO BEHO (FUGA)',
    },
    {
      abbreviation: 'BEIR',
      name: 'Beira',
    },
    {
      abbreviation: 'BELE',
      name: 'Belet uen',
    },
    {
      abbreviation: 'BENI',
      name: 'Beni',
    },
    {
      abbreviation: 'BENT',
      name: 'Bentiu',
    },
    {
      abbreviation: 'BER',
      name: 'BEREGA',
    },
    {
      abbreviation: 'BIEM',
      name: 'Biem',
    },
    {
      abbreviation: 'BIH',
      name: 'BIHARU',
    },
    {
      abbreviation: 'BILL',
      name: 'Billing',
    },
    {
      abbreviation: 'BIM',
      name: 'BIHARAMULO',
    },
    {
      abbreviation: 'BUKA',
      name: 'Bukasa',
    },
    {
      abbreviation: 'BLA',
      name: 'BLANTYRE',
    },
    {
      abbreviation: 'BOGA',
      name: 'Boga',
    },
    {
      abbreviation: 'BOME',
      name: 'Bomet',
    },
    {
      abbreviation: 'BOR',
      name: 'Bor',
    },
    {
      abbreviation: 'BORA',
      name: 'Borama',
    },
    {
      abbreviation: 'BOSAD',
      name: 'RPt FIR NBI - KIGALI',
    },
    {
      abbreviation: 'BUAL',
      name: 'Buale',
    },
    {
      abbreviation: 'BUF',
      name: 'BUCK REEF',
    },
    {
      abbreviation: 'BUFK',
      name: 'Kilimanjaro Buffalo lodge',
    },
    {
      abbreviation: 'BUG',
      name: 'BUGER',
    },
    {
      abbreviation: 'BUGA',
      name: 'Bugambe',
    },
    {
      abbreviation: 'BUGU',
      name: 'Bugungu',
    },
    {
      abbreviation: 'BUJU',
      name: 'Bujumbura',
    },
    {
      abbreviation: 'BUK',
      name: 'BUKOBA',
    },
    {
      abbreviation: 'BKAV',
      name: 'Bukavu',
    },
    {
      abbreviation: 'BUN',
      name: 'BUNDA',
    },
    {
      abbreviation: 'BUNG',
      name: 'Bungoma',
    },
    {
      abbreviation: 'BUNI',
      name: 'Bunia',
    },
    {
      abbreviation: 'BUON',
      name: 'Buong',
    },
    {
      abbreviation: 'BUOT',
      name: 'Buoth',
    },
    {
      abbreviation: 'BUTA',
      name: 'Bura Tana',
    },
    {
      abbreviation: 'BUSI',
      name: 'Busia',
    },
    {
      abbreviation: 'BUTE',
      name: 'Butembo',
    },
    {
      abbreviation: 'CHA',
      name: 'CHANKONDE',
    },
    {
      abbreviation: 'CHEL',
      name: 'Chelkou',
    },
    {
      abbreviation: 'CHG',
      name: 'CHAGANA',
    },
    {
      abbreviation: 'CHOB',
      name: 'Chobe',
    },
    {
      abbreviation: 'CHOT',
      name: 'Chotbura',
    },
    {
      abbreviation: 'CHU',
      name: 'CHUNYA',
    },
    {
      abbreviation: 'CHV',
      name: 'CHIVANJEE',
    },
    {
      abbreviation: 'CML',
      name: 'CHIMALA',
    },
    {
      abbreviation: 'CPT',
      name: 'CHIPATA',
    },
    {
      abbreviation: 'D',
      name: 'Point D',
    },
    {
      abbreviation: 'DABA',
      name: 'Daba',
    },
    {
      abbreviation: 'DABL',
      name: 'Dablual',
    },
    {
      abbreviation: 'DAD',
      name: 'DAREDA',
    },
    {
      abbreviation: 'DADA',
      name: 'Dadaab',
    },
    {
      abbreviation: 'DAK',
      name: 'DAKAWA',
    },
    {
      abbreviation: 'DAGA',
      name: 'Daga Post (Darjo)',
    },
    {
      abbreviation: 'DAR',
      name: 'Dar es Salaam',
    },
    {
      abbreviation: 'DATAN',
      name: 'DATAN',
    },
    {
      abbreviation: 'DEBON',
      name: 'RPt KIL TMA - DOD',
    },
    {
      abbreviation: 'DING',
      name: 'Dingila',
    },
    {
      abbreviation: 'DINS',
      name: 'Dinsor',
    },
    {
      abbreviation: 'DJIB',
      name: 'Djibouti',
    },
    {
      abbreviation: 'DOD',
      name: 'Dodoma',
    },
    {
      abbreviation: 'DOKO',
      name: 'Doko',
    },
    {
      abbreviation: 'DORU',
      name: 'Doruma',
    },
    {
      abbreviation: 'DUNG',
      name: 'Dungu',
    },
    {
      abbreviation: 'DUNM',
      name: 'Dungu MONUC',
    },
    {
      abbreviation: 'DZO',
      name: 'Dzoudzi (Komoro island)',
    },
    {
      abbreviation: 'E1',
      name: 'East 1',
    },
    {
      abbreviation: 'E2',
      name: 'East 2',
    },
    {
      abbreviation: 'E3',
      name: 'East 3',
    },
    {
      abbreviation: 'EBB',
      name: 'Entebbe',
    },
    {
      abbreviation: 'EDGOX',
      name: 'EDGOX',
    },
    {
      abbreviation: 'EGREK',
      name: 'EGREK',
    },
    {
      abbreviation: 'ELDE',
      name: 'Eldere',
    },
    {
      abbreviation: 'ELDI',
      name: 'Eldoret  International',
    },
    {
      abbreviation: 'ELDO',
      name: 'Eldoret Old',
    },
    {
      abbreviation: 'ELOBO',
      name: 'RPt FIR MWA - BUKAVU',
    },
    {
      abbreviation: 'ELWA',
      name: 'El Wak North',
    },
    {
      abbreviation: 'EM',
      name: 'EM NDB',
    },
    {
      abbreviation: 'EMB',
      name: 'EMBALBAL',
    },
    {
      abbreviation: 'EMBU',
      name: 'Embu',
    },
    {
      abbreviation: 'EMU',
      name: 'EMBU',
    },
    {
      abbreviation: 'END',
      name: 'ENDULEN',
    },
    {
      abbreviation: 'ENG',
      name: 'ENG Closed - Use ORK',
    },
    {
      abbreviation: 'ENJ',
      name: 'ENGISIAJATA',
    },
    {
      abbreviation: 'ENN',
      name: 'ENGORIKA',
    },
    {
      abbreviation: 'ENO',
      name: 'ENGESERO',
    },
    {
      abbreviation: 'ENR',
      name: 'ENGARUKA',
    },
    {
      abbreviation: 'ENS',
      name: 'ENGORIKA  SOUTH',
    },
    {
      abbreviation: 'ENY',
      name: 'ENDANYAWISH',
    },
    {
      abbreviation: 'EPSEK',
      name: 'EPSEK',
    },
    {
      abbreviation: 'EPUL',
      name: 'Epulu',
    },
    {
      abbreviation: 'ERO',
      name: 'ENGARESERO',
    },
    {
      abbreviation: 'ESI',
      name: 'ESILALEI',
    },
    {
      abbreviation: 'EVATO',
      name: 'RPt FIR  DOD - NBI',
    },
    {
      abbreviation: 'FALA',
      name: 'LANSERIA',
    },
    {
      abbreviation: 'FAPP',
      name: 'Polokwane International',
    },
    {
      abbreviation: 'FARA',
      name: 'Faradje',
    },
    {
      abbreviation: 'FDAMA',
      name: 'FIR  DAR - MAKTAU',
    },
    {
      abbreviation: 'FIK',
      name: 'FORT IKOMA   (Army)',
    },
    {
      abbreviation: 'FKIMA',
      name: 'FIR  KIL - MAKTAU',
    },
    {
      abbreviation: 'FKINA',
      name: 'FIR  KIL - NAMANGA',
    },
    {
      abbreviation: 'FNBDO',
      name: 'FIR  NBI - DOD',
    },
    {
      abbreviation: 'FNBKI',
      name: 'FIR  KIL - NBI',
    },
    {
      abbreviation: 'FNBMZ',
      name: 'FIR  MWA - NBI',
    },
    {
      abbreviation: 'FORT',
      name: 'Fort Portal',
    },
    {
      abbreviation: 'GABSO',
      name: 'RPt FIR 100nm NBI - DAR',
    },
    {
      abbreviation: 'GADLA',
      name: 'RPt MSA TMA - KIL',
    },
    {
      abbreviation: 'GANY',
      name: 'Ganyiel',
    },
    {
      abbreviation: 'GARI',
      name: 'Garissa',
    },
    {
      abbreviation: 'GARS',
      name: 'Garsen',
    },
    {
      abbreviation: 'GATE',
      name: 'Gater',
    },
    {
      abbreviation: 'GATU',
      name: 'Gatab Upper',
    },
    {
      abbreviation: 'GEI',
      name: 'GEITA closed, see NYM',
    },
    {
      abbreviation: 'GEREN',
      name: 'RPt 117nm DAR - NBI',
    },
    {
      abbreviation: 'GERUB',
      name: 'RPt 60nm NW DAR',
    },
    {
      abbreviation: 'GETAB',
      name: 'RPt FIR MWA - BUJ',
    },
    {
      abbreviation: 'GG',
      name: 'GG',
    },
    {
      abbreviation: 'GITNO',
      name: 'Gitno',
    },
    {
      abbreviation: 'GMA',
      name: 'O/head Goma',
    },
    {
      abbreviation: 'GODE',
      name: 'Gode',
    },
    {
      abbreviation: 'GOM',
      name: 'GOMVU AMANI',
    },
    {
      abbreviation: 'GOMA',
      name: 'Goma',
    },
    {
      abbreviation: 'GULU',
      name: 'Gulu',
    },
    {
      abbreviation: 'GURN',
      name: 'Gurnyang',
    },
    {
      abbreviation: 'HABA',
      name: 'Habaswein',
    },
    {
      abbreviation: 'HAR',
      name: 'HARARE',
    },
    {
      abbreviation: 'HARA',
      name: 'Haradera',
    },
    {
      abbreviation: 'HARG',
      name: 'Hargeisa',
    },
    {
      abbreviation: 'HAY',
      name: 'HAYDOM',
    },
    {
      abbreviation: 'HBQ',
      name: 'HARBANQET',
    },
    {
      abbreviation: 'HBV',
      name: 'HBV',
    },
    {
      abbreviation: 'HER',
      name: 'HERI  HOSPITAL',
    },
    {
      abbreviation: 'HKFG',
      name: 'Kalokol',
    },
    {
      abbreviation: 'HOLA',
      name: 'Hola',
    },
    {
      abbreviation: 'HOM',
      name: 'HOMBOLO   Out of use',
    },
    {
      abbreviation: 'HOMA',
      name: 'Homa Bay',
    },
    {
      abbreviation: 'AWOD',
      name: 'Awoda',
    },
    {
      abbreviation: 'HUZ',
      name: 'HUZI',
    },
    {
      abbreviation: 'IAM',
      name: 'IAMBI',
    },
    {
      abbreviation: 'IBO',
      name: 'IBO',
    },
    {
      abbreviation: 'IDO',
      name: 'IDODOMA',
    },
    {
      abbreviation: 'IFA',
      name: 'IFAKARA',
    },
    {
      abbreviation: 'IJAR',
      name: 'Ijara',
    },
    {
      abbreviation: 'IKI',
      name: 'IKUISHI OIBOR',
    },
    {
      abbreviation: 'IKOT',
      name: 'Ikotos',
    },
    {
      abbreviation: 'IKU',
      name: 'IKUKWA',
    },
    {
      abbreviation: 'ILE',
      name: 'ILEMBULA   Out of use',
    },
    {
      abbreviation: 'ILEN',
      name: 'Ileret North',
    },
    {
      abbreviation: 'IMPA',
      name: 'Impala Ranch',
    },
    {
      abbreviation: 'IMSAN',
      name: 'Imsan',
    },
    {
      abbreviation: 'IMSAT',
      name: 'RPt DAR TMA - DOD',
    },
    {
      abbreviation: 'INY',
      name: 'INYONGA',
    },
    {
      abbreviation: 'IPE',
      name: 'IPERA',
    },
    {
      abbreviation: 'IRI',
      name: 'Iringa',
    },
    {
      abbreviation: 'ISA',
      name: 'ISAVWA   Out of use',
    },
    {
      abbreviation: 'ISHA',
      name: 'Ishasha',
    },
    {
      abbreviation: 'ISIO',
      name: 'Isiolo',
    },
    {
      abbreviation: 'ISIR',
      name: 'Isiro',
    },
    {
      abbreviation: 'ISS',
      name: 'ISSEKE    Out of use',
    },
    {
      abbreviation: 'ITA',
      name: 'ITANANA',
    },
    {
      abbreviation: 'ITI',
      name: 'ITIGI',
    },
    {
      abbreviation: 'IWO',
      name: 'IWOWO',
    },
    {
      abbreviation: 'JAIB',
      name: 'Jaibor',
    },
    {
      abbreviation: 'JIEC',
      name: 'Jiech',
    },
    {
      abbreviation: 'JINJ',
      name: 'Jinja',
    },
    {
      abbreviation: 'JUBA',
      name: 'Juba',
    },
    {
      abbreviation: 'KAAB',
      name: 'Kaabong',
    },
    {
      abbreviation: 'KBAR',
      name: 'Kabarnet',
    },
    {
      abbreviation: 'KAH',
      name: 'KAHUNDA',
    },
    {
      abbreviation: 'KAIS',
      name: 'Kaiso',
    },
    {
      abbreviation: 'KAJJ',
      name: 'Kajjansi',
    },
    {
      abbreviation: 'KAJI',
      name: 'Kajiado',
    },
    {
      abbreviation: 'KAK',
      name: 'KAKESYO',
    },
    {
      abbreviation: 'KAKA',
      name: 'Kakamega',
    },
    {
      abbreviation: 'KAKI',
      name: 'Kakira',
    },
    {
      abbreviation: 'KAKU',
      name: 'Kakuma',
    },
    {
      abbreviation: 'KAL',
      name: 'KALIUA',
    },
    {
      abbreviation: 'KALA',
      name: 'Kalacha',
    },
    {
      abbreviation: 'KAM',
      name: 'KALEMIE',
    },
    {
      abbreviation: 'KAMB',
      name: 'Kambi Ya Samaki',
    },
    {
      abbreviation: 'KAPO',
      name: 'Kapoeta',
    },
    {
      abbreviation: 'KAPU',
      name: 'Kaputir',
    },
    {
      abbreviation: 'KAR',
      name: 'KARONGA',
    },
    {
      abbreviation: 'KARG',
      name: 'Kargi',
    },
    {
      abbreviation: 'KARGO',
      name: 'Kargi  Overhead',
    },
    {
      abbreviation: 'KARP',
      name: 'Karpedo',
    },
    {
      abbreviation: 'KAS',
      name: 'Kasulu',
    },
    {
      abbreviation: 'KASE',
      name: 'Kasese',
    },
    {
      abbreviation: 'KASEMPA',
      name: 'Kasempa',
    },
    {
      abbreviation: 'KATH',
      name: 'Kathieth',
    },
    {
      abbreviation: 'KAUD',
      name: 'Kauda',
    },
    {
      abbreviation: 'KAVAR',
      name: 'Kavar',
    },
    {
      abbreviation: 'KAYO',
      name: 'Kayonza',
    },
    {
      abbreviation: 'KBD',
      name: 'KIBIDALE   FARM',
    },
    {
      abbreviation: 'KEEK',
      name: 'Keekorok',
    },
    {
      abbreviation: 'KEEW',
      name: 'Keew',
    },
    {
      abbreviation: 'KERI',
      name: 'Kericho',
    },
    {
      abbreviation: 'KERL',
      name: 'Keriel',
    },
    {
      abbreviation: 'KGL',
      name: 'Kigali',
    },
    {
      abbreviation: 'KHM',
      name: 'KAHAMA',
    },
    {
      abbreviation: 'KIA',
      name: 'KIGANGA -  Out of use',
    },
    {
      abbreviation: 'KIB',
      name: 'KIBONDO',
    },
    {
      abbreviation: 'KIBI',
      name: 'Kibimba',
    },
    {
      abbreviation: 'KICH',
      name: 'Kichwa Tembo',
    },
    {
      abbreviation: 'KIDE',
      name: 'Kidepo',
    },
    {
      abbreviation: 'KIEC',
      name: 'Kiech Kuon',
    },
    {
      abbreviation: 'KIG',
      name: 'Kigoma',
    },
    {
      abbreviation: 'KIH',
      name: 'KIHANSI',
    },
    {
      abbreviation: 'KIHI',
      name: 'Kihihi',
    },
    {
      abbreviation: 'KIJ',
      name: 'KIJERESHI',
    },
    {
      abbreviation: 'KIJA',
      name: 'Kijabe',
    },
    {
      abbreviation: 'KIJU',
      name: 'Kijura',
    },
    {
      abbreviation: 'KIL',
      name: 'KILIMANJARO',
    },
    {
      abbreviation: 'KILIFI',
      name: 'Kilifi Plantation Farm',
    },
    {
      abbreviation: 'KIM',
      name: 'KIMAMBA',
    },
    {
      abbreviation: 'KIN',
      name: 'KINGUPIRA',
    },
    {
      abbreviation: 'KIND',
      name: 'Kindu',
    },
    {
      abbreviation: 'KINY',
      name: 'Kinyara',
    },
    {
      abbreviation: 'KIR',
      name: 'KIHURUMILA',
    },
    {
      abbreviation: 'KIRI',
      name: 'Kiriel',
    },
    {
      abbreviation: 'KIRN',
      name: 'Kirnya',
    },
    {
      abbreviation: 'KIRO',
      name: 'KIRONDATAL (KIOMBOI)',
    },
    {
      abbreviation: 'KISA',
      name: 'Kisaru',
    },
    {
      abbreviation: 'KSAN',
      name: 'Kisangani / Bangoka Intl',
    },
    {
      abbreviation: 'KISI',
      name: 'Kisii',
    },
    {
      abbreviation: 'KISM',
      name: 'Kismayu',
    },
    {
      abbreviation: 'KISO',
      name: 'Kisoro',
    },
    {
      abbreviation: 'KISU',
      name: 'Kisumu',
    },
    {
      abbreviation: 'KIT',
      name: 'KITERAKA',
    },
    {
      abbreviation: 'KITA',
      name: 'Kitale',
    },
    {
      abbreviation: 'KTUI',
      name: 'Kitui',
    },
    {
      abbreviation: 'KIU',
      name: 'KIJUNGU',
    },
    {
      abbreviation: 'KIUN',
      name: 'Kiunga',
    },
    {
      abbreviation: 'KIWA',
      name: 'Kiwayu',
    },
    {
      abbreviation: 'KIY',
      name: 'KIBAYA',
    },
    {
      abbreviation: 'KLM',
      name: 'KILOMBERO',
    },
    {
      abbreviation: 'KLN',
      name: 'KALENE',
    },
    {
      abbreviation: 'KLS',
      name: 'KILOSA',
    },
    {
      abbreviation: 'KLT',
      name: 'KILIMATINDE',
    },
    {
      abbreviation: 'KLW',
      name: 'KILWA   MASOKO',
    },
    {
      abbreviation: 'KLY',
      name: 'KALYA',
    },
    {
      abbreviation: 'KNM',
      name: 'KNM',
    },
    {
      abbreviation: 'KOCH',
      name: 'Koch',
    },
    {
      abbreviation: 'KODO',
      name: 'Kodok',
    },
    {
      abbreviation: 'KOG',
      name: 'KONGWA',
    },
    {
      abbreviation: 'KOIC',
      name: 'Koich',
    },
    {
      abbreviation: 'KOKW',
      name: 'Kokwototo',
    },
    {
      abbreviation: 'KON',
      name: 'KONDOA',
    },
    {
      abbreviation: 'KOOP',
      name: 'Koop',
    },
    {
      abbreviation: 'KORR',
      name: 'Korr (Catholic)',
    },
    {
      abbreviation: 'KRG',
      name: 'KARAGWE',
    },
    {
      abbreviation: 'KTL',
      name: 'KITALE',
    },
    {
      abbreviation: 'KUAJ',
      name: 'Kuajok',
    },
    {
      abbreviation: 'KUEI',
      name: 'Kuei',
    },
    {
      abbreviation: 'KUER',
      name: 'Kuernyang',
    },
    {
      abbreviation: 'KUEY',
      name: 'Kuey',
    },
    {
      abbreviation: 'KUMI',
      name: 'Kumi',
    },
    {
      abbreviation: 'KURO',
      name: 'Kuron',
    },
    {
      abbreviation: 'LABAT',
      name: 'LABAT',
    },
    {
      abbreviation: 'LABO',
      name: 'Labone',
    },
    {
      abbreviation: 'LADO',
      name: 'Lado',
    },
    {
      abbreviation: 'LAIS',
      name: 'Laisamis',
    },
    {
      abbreviation: 'LAM',
      name: 'LAMAI',
    },
    {
      abbreviation: 'LAMU',
      name: 'Lamu',
    },
    {
      abbreviation: 'LANK',
      name: 'Lankien',
    },
    {
      abbreviation: 'LEKO',
      name: 'Lekongole',
    },
    {
      abbreviation: 'LGA',
      name: 'LUGANGA',
    },
    {
      abbreviation: 'LGG',
      name: 'LIGUNGA',
    },
    {
      abbreviation: 'LIET',
      name: 'Liethnom',
    },
    {
      abbreviation: 'LIG',
      name: 'LIGERA',
    },
    {
      abbreviation: 'LIIL',
      name: 'Liil',
    },
    {
      abbreviation: 'LIL',
      name: 'Kamuzu International Airport -Lilongwe',
    },
    {
      abbreviation: 'LILL',
      name: 'Lill',
    },
    {
      abbreviation: 'LIN',
      name: 'LINDI',
    },
    {
      abbreviation: 'LIRA',
      name: 'Lira',
    },
    {
      abbreviation: 'LIU',
      name: 'LIULI',
    },
    {
      abbreviation: 'LIVI',
      name: 'Livingstone',
    },
    {
      abbreviation: 'LIW',
      name: 'LIWALE',
    },
    {
      abbreviation: 'LKM',
      name: 'LAKE MANYARA',
    },
    {
      abbreviation: 'LKY',
      name: 'LIKUYU   Out of use',
    },
    {
      abbreviation: 'LND',
      name: 'LONDONI',
    },
    {
      abbreviation: 'LOA',
      name: 'LOLERA',
    },
    {
      abbreviation: 'LOB',
      name: 'LOBO  ( Malambo Safari )',
    },
    {
      abbreviation: 'LODW',
      name: 'Lodwar',
    },
    {
      abbreviation: 'LOGL',
      name: 'Loglogo',
    },
    {
      abbreviation: 'LOI',
      name: 'LOIBERSOIT',
    },
    {
      abbreviation: 'LOIS',
      name: 'Loisaba',
    },
    {
      abbreviation: 'LOKI',
      name: 'Lokichoggio',
    },
    {
      abbreviation: 'LOKO',
      name: 'Lokori',
    },
    {
      abbreviation: 'LOKU',
      name: 'Lokutok',
    },
    {
      abbreviation: 'LOL',
      name: 'LOLIONDO',
    },
    {
      abbreviation: 'LORU',
      name: 'Lorugumu',
    },
    {
      abbreviation: 'LOS',
      name: 'LOIBOSOIT S',
    },
    {
      abbreviation: 'LOSIN',
      name: 'RPt Abeam ARU DOD-NBI',
    },
    {
      abbreviation: 'LOT',
      name: 'LOIBERSIRET',
    },
    {
      abbreviation: 'LOTAS',
      name: 'LOTAS',
    },
    {
      abbreviation: 'LOTRU',
      name: 'LOTRU',
    },
    {
      abbreviation: 'LOV',
      name: 'LOV',
    },
    {
      abbreviation: 'LOYE',
      name: 'Loyengalani',
    },
    {
      abbreviation: 'LUAL',
      name: 'Lualdit',
    },
    {
      abbreviation: 'LUB',
      name: 'Lubumbashi',
    },
    {
      abbreviation: 'LUDOL',
      name: 'RPt FIR DAR - NBI',
    },
    {
      abbreviation: 'LUG',
      name: 'LUGALA',
    },
    {
      abbreviation: 'LUGAP',
      name: 'RPt DAR TMA - MWA',
    },
    {
      abbreviation: 'LUH',
      name: 'LUHANGA',
    },
    {
      abbreviation: 'LUS',
      name: 'LUSAKA',
    },
    {
      abbreviation: 'LUUQ',
      name: 'Luuq',
    },
    {
      abbreviation: 'M',
      name: 'Point M',
    },
    {
      abbreviation: 'MAA',
      name: 'MALYA',
    },
    {
      abbreviation: 'MABI',
      name: 'Mabior',
    },
    {
      abbreviation: 'MADH',
      name: 'Madhol 2',
    },
    {
      abbreviation: 'MADHO',
      name: 'Madhol-1 Overhead',
    },
    {
      abbreviation: 'MADI',
      name: 'Mading',
    },
    {
      abbreviation: 'MADO',
      name: 'Mado Gashi',
    },
    {
      abbreviation: 'MAF',
      name: 'MAFINGA  (army)',
    },
    {
      abbreviation: 'MAG',
      name: 'MAGAMBUA',
    },
    {
      abbreviation: 'MAGA',
      name: 'Magadi',
    },
    {
      abbreviation: 'MAGW',
      name: 'Magwe',
    },
    {
      abbreviation: 'MAH',
      name: 'MAHANJE (MADABA)',
    },
    {
      abbreviation: 'MAIK',
      name: 'Maikona',
    },
    {
      abbreviation: 'MAIW',
      name: 'Maiwut',
    },
    {
      abbreviation: 'MAJ',
      name: 'MAJIRI',
    },
    {
      abbreviation: 'MAK',
      name: 'MAKANDA',
    },
    {
      abbreviation: 'MAKI',
      name: 'Makindu',
    },
    {
      abbreviation: 'MAKTA',
      name: 'RPt MAKTAU  E of KILI',
    },
    {
      abbreviation: 'MAL',
      name: 'MALINDI',
    },
    {
      abbreviation: 'MALA',
      name: 'Malakal',
    },
    {
      abbreviation: 'MALI',
      name: 'Malindi',
    },
    {
      abbreviation: 'MLOU',
      name: 'Marial Lou',
    },
    {
      abbreviation: 'MALU',
      name: 'Malualkon',
    },
    {
      abbreviation: 'MAMA',
      name: 'Masai Mara Camp',
    },
    {
      abbreviation: 'MAMB',
      name: 'Mambasa',
    },
    {
      abbreviation: 'MAN',
      name: 'MANYONI',
    },
    {
      abbreviation: 'MAND',
      name: 'Mandera',
    },
    {
      abbreviation: 'MANK',
      name: 'Mankien',
    },
    {
      abbreviation: 'MAPE',
      name: 'Mapel',
    },
    {
      abbreviation: 'MAR',
      name: 'MARUMBA',
    },
    {
      abbreviation: 'MARB',
      name: 'Maralal (Boma)',
    },
    {
      abbreviation: 'MARI',
      name: 'Maridi',
    },
    {
      abbreviation: 'MARK',
      name: 'Maralal (Kisima)',
    },
    {
      abbreviation: 'MARS',
      name: 'Marsabit',
    },
    {
      abbreviation: 'MARSO',
      name: 'Marsabit Overhead',
    },
    {
      abbreviation: 'MAS',
      name: 'MASWA',
    },
    {
      abbreviation: 'MASE',
      name: 'Mara Serena',
    },
    {
      abbreviation: 'MASK',
      name: 'Masika River',
    },
    {
      abbreviation: 'MAYA',
      name: 'Mayandit',
    },
    {
      abbreviation: 'MAYE',
      name: 'Mayen Abun',
    },
    {
      abbreviation: 'MAYT',
      name: 'Mayendit',
    },
    {
      abbreviation: 'MAZ',
      name: 'MATYAZO',
    },
    {
      abbreviation: 'MBA',
      name: 'MBARALI  (RICE)',
    },
    {
      abbreviation: 'MBAI',
      name: 'Marial Bai',
    },
    {
      abbreviation: 'MBAL',
      name: 'Mbalambala',
    },
    {
      abbreviation: 'MBAR',
      name: 'Mbarara',
    },
    {
      abbreviation: 'MBB',
      name: 'MBAMBA BAY',
    },
    {
      abbreviation: 'MBG',
      name: 'MBUGA',
    },
    {
      abbreviation: 'MBI',
      name: 'MBINGA',
    },
    {
      abbreviation: 'MBO',
      name: 'MBOLIMBOLI',
    },
    {
      abbreviation: 'MBS',
      name: 'Mbesa',
    },
    {
      abbreviation: 'MBU',
      name: 'MBUYU',
    },
    {
      abbreviation: 'MBY',
      name: 'Mbeya',
    },
    {
      abbreviation: 'MCH',
      name: 'MCHUKWI',
    },
    {
      abbreviation: 'MDA',
      name: 'MANDA',
    },
    {
      abbreviation: 'MDRA',
      name: 'Mandera reporting point',
    },
    {
      abbreviation: 'MDS',
      name: 'MADUNDAS',
    },
    {
      abbreviation: 'MECU',
      name: 'Mecupe',
    },
    {
      abbreviation: 'MENI',
      name: 'Menime',
    },
    {
      abbreviation: 'MERKU',
      name: 'RPt FIR KIL - MSA',
    },
    {
      abbreviation: 'MESIT',
      name: 'MESIT',
    },
    {
      abbreviation: 'MFA',
      name: 'MAFIA',
    },
    {
      abbreviation: 'MFAN',
      name: 'Mfangano',
    },
    {
      abbreviation: 'MGA',
      name: 'MGANDU',
    },
    {
      abbreviation: 'MGZ',
      name: 'MAGAZINI',
    },
    {
      abbreviation: 'MIGO',
      name: 'Migori',
    },
    {
      abbreviation: 'MIK',
      name: 'MIKUMI   (KIKOBAGA)',
    },
    {
      abbreviation: 'MIS',
      name: 'MISHAMO',
    },
    {
      abbreviation: 'MJI',
      name: 'MJI MWEMA',
    },
    {
      abbreviation: 'MKG',
      name: 'MAKIUNGU',
    },
    {
      abbreviation: 'MKM',
      name: 'MAKAME',
    },
    {
      abbreviation: 'MKO',
      name: 'MKOMAZZI',
    },
    {
      abbreviation: 'MKW',
      name: 'MKWAJA',
    },
    {
      abbreviation: 'MLB',
      name: 'MALAMBO',
    },
    {
      abbreviation: 'MOC',
      name: 'MOCIMBOA DA PRAIA',
    },
    {
      abbreviation: 'MODAM',
      name: 'RPt KIL TMA  ARU - MWA',
    },
    {
      abbreviation: 'MOM',
      name: 'MOMBO',
    },
    {
      abbreviation: 'MON',
      name: 'MONIK',
    },
    {
      abbreviation: 'MONG',
      name: 'Mongalla',
    },
    {
      abbreviation: 'MOR',
      name: 'Morogoro',
    },
    {
      abbreviation: 'MORO',
      name: 'Moroto',
    },
    {
      abbreviation: 'MORU',
      name: 'Morulem',
    },
    {
      abbreviation: 'MOS',
      name: 'Moshi',
    },
    {
      abbreviation: 'MOTO',
      name: 'Motot',
    },
    {
      abbreviation: 'MOYL',
      name: 'Moyale Lower',
    },
    {
      abbreviation: 'MOYO',
      name: 'Moyo',
    },
    {
      abbreviation: 'MOYU',
      name: 'Moyale Upper',
    },
    {
      abbreviation: 'MPA',
      name: 'Mpanda',
    },
    {
      abbreviation: 'MPW',
      name: 'MPWAPWA',
    },
    {
      abbreviation: 'MSA',
      name: 'Moi International Airport -Mombasa',
    },
    {
      abbreviation: 'MSE',
      name: 'MUSE',
    },
    {
      abbreviation: 'MSG',
      name: 'MSANGAJI',
    },
    {
      abbreviation: 'MSI',
      name: 'MASINDI TZ',
    },
    {
      abbreviation: 'MSK',
      name: 'MASOKO out of use',
    },
    {
      abbreviation: 'MSS',
      name: 'MASASI',
    },
    {
      abbreviation: 'MSU',
      name: 'MASUSU',
    },
    {
      abbreviation: 'MTE',
      name: 'MTERA',
    },
    {
      abbreviation: 'MTG',
      name: 'MATAMANGA',
    },
    {
      abbreviation: 'MTL',
      name: 'MATALA',
    },
    {
      abbreviation: 'MTM',
      name: 'MTEMERE',
    },
    {
      abbreviation: 'MTU',
      name: 'MTUMBIKA',
    },
    {
      abbreviation: 'MTW',
      name: 'MTWARA',
    },
    {
      abbreviation: 'MUBAK',
      name: 'MUBAK',
    },
    {
      abbreviation: 'MUE',
      name: 'MUEDA',
    },
    {
      abbreviation: 'MUG',
      name: 'MUGUMU',
    },
    {
      abbreviation: 'MUI',
      name: 'MUFINDI ( S)',
    },
    {
      abbreviation: 'MUKINGE',
      name: 'Mukinge',
    },
    {
      abbreviation: 'MUMTU',
      name: 'RPt KIL TMA - DAR',
    },
    {
      abbreviation: 'MUND',
      name: 'Mundri',
    },
    {
      abbreviation: 'MUNG',
      name: 'Mungwalu',
    },
    {
      abbreviation: 'MUR',
      name: 'MURGWANZA',
    },
    {
      abbreviation: 'MUS',
      name: 'MUSOMA',
    },
    {
      abbreviation: 'MUSI',
      name: 'Musiara',
    },
    {
      abbreviation: 'MUTO',
      name: 'Mutomo',
    },
    {
      abbreviation: 'MUZI',
      name: 'Muzizi',
    },
    {
      abbreviation: 'MVOL',
      name: 'Mvolo',
    },
    {
      abbreviation: 'MVU',
      name: 'MVUMI',
    },
    {
      abbreviation: 'MWA',
      name: 'Mwanza',
    },
    {
      abbreviation: 'MWD',
      name: 'MWADUI',
    },
    {
      abbreviation: 'MWEI',
      name: 'Mweiga',
    },
    {
      abbreviation: 'MWEN',
      name: 'Mwenge',
    },
    {
      abbreviation: 'MWEY',
      name: 'Mweya',
    },
    {
      abbreviation: 'MWL',
      name: 'MWAILANJE',
    },
    {
      abbreviation: 'MZ',
      name: 'MZ',
    },
    {
      abbreviation: 'MZU',
      name: 'MZUZU',
    },
    {
      abbreviation: 'NABRO',
      name: 'NABRO',
    },
    {
      abbreviation: 'NAC',
      name: 'NACHINGWEA',
    },
    {
      abbreviation: 'NAGE',
      name: 'Nagero',
    },
    {
      abbreviation: 'NAGI',
      name: 'Nagishot',
    },
    {
      abbreviation: 'NAGO',
      name: 'RPt TMA DAR-MTW',
    },
    {
      abbreviation: 'NAI',
      name: 'NAINOKANOKA',
    },
    {
      abbreviation: 'NAIV',
      name: 'Naivasha',
    },
    {
      abbreviation: 'NAK',
      name: 'NAK-Nakuru',
    },
    {
      abbreviation: 'NAKAT',
      name: 'NAKAT',
    },
    {
      abbreviation: 'NAKU',
      name: 'Nakuru',
    },
    {
      abbreviation: 'NAM',
      name: 'NAMANYERE',
    },
    {
      abbreviation: 'NANY',
      name: 'Nanyuki',
    },
    {
      abbreviation: 'NARI',
      name: 'Nariokotoke',
    },
    {
      abbreviation: 'NAUR',
      name: 'Naurrur',
    },
    {
      abbreviation: 'NAY',
      name: 'NAYOBI',
    },
    {
      abbreviation: 'NBI',
      name: 'Nairobi Wilson',
    },
    {
      abbreviation: 'NBIMN',
      name: 'NBI Monastry',
    },
    {
      abbreviation: 'NBIVM',
      name: 'NBI Visual Marker',
    },
    {
      abbreviation: 'NBIZB',
      name: 'NBI Zone Boundary South',
    },
    {
      abbreviation: 'NBN',
      name: 'NABERERA',
    },
    {
      abbreviation: 'NBNN',
      name: 'NABERERA N',
    },
    {
      abbreviation: 'NBO',
      name: 'NAIROBI JOMO KEN',
    },
    {
      abbreviation: 'NDA',
      name: 'NDALA',
    },
    {
      abbreviation: 'NDJA',
      name: "N'djamena",
    },
    {
      abbreviation: 'NDOLA',
      name: 'Ndola',
    },
    {
      abbreviation: 'NDU',
      name: 'NDUTU  ( Lk Lgarya )',
    },
    {
      abbreviation: 'NEBO',
      name: 'Nebobongo',
    },
    {
      abbreviation: 'NEKAP',
      name: 'Nekap',
    },
    {
      abbreviation: 'NESAL',
      name: 'NESAL',
    },
    {
      abbreviation: 'NEW',
      name: 'NEWALA',
    },
    {
      abbreviation: 'NGA',
      name: 'NGAITI',
    },
    {
      abbreviation: 'NGAO',
      name: 'Ngao',
    },
    {
      abbreviation: 'NGE',
      name: 'NGERENGERE  (P6)',
    },
    {
      abbreviation: 'NGG',
      name: 'NGAGE   Out of use',
    },
    {
      abbreviation: 'NGIN',
      name: 'Nginyang',
    },
    {
      abbreviation: 'NGK',
      name: 'NGURUKA',
    },
    {
      abbreviation: 'NGN',
      name: 'NGARE  NAIROBI',
    },
    {
      abbreviation: 'NGO',
      name: 'Ngorogoro',
    },
    {
      abbreviation: 'NGOP',
      name: 'Ngop',
    },
    {
      abbreviation: 'NGR',
      name: 'NGARA',
    },
    {
      abbreviation: 'NGU',
      name: 'NGUDU',
    },
    {
      abbreviation: 'NGUR',
      name: 'Ngurunit',
    },
    {
      abbreviation: 'NGW',
      name: 'NGWAZI',
    },
    {
      abbreviation: 'NIAL',
      name: 'Nialdhiu',
    },
    {
      abbreviation: 'NIMU',
      name: 'Nimule',
    },
    {
      abbreviation: 'NJO',
      name: 'NJOMBE',
    },
    {
      abbreviation: 'NKI',
      name: 'NKINGA',
    },
    {
      abbreviation: 'NMG',
      name: 'NAMANGA',
    },
    {
      abbreviation: 'NMP',
      name: 'NAMPULA',
    },
    {
      abbreviation: 'NMW',
      name: 'NAMWANGWA',
    },
    {
      abbreviation: 'NN',
      name: 'Entebbe Overhead',
    },
    {
      abbreviation: 'NUBA',
      name: 'Nuba',
    },
    {
      abbreviation: 'NV',
      name: 'NV-Nairobi',
    },
    {
      abbreviation: 'NYA',
      name: 'NYAMABUYE',
    },
    {
      abbreviation: 'NYAD',
      name: 'Nyadin',
    },
    {
      abbreviation: 'NYAH',
      name: 'Nyahururu',
    },
    {
      abbreviation: 'NYAL',
      name: 'Nyal',
    },
    {
      abbreviation: 'NYAM',
      name: 'Nyamlel',
    },
    {
      abbreviation: 'NYAN',
      name: 'Nyankunde',
    },
    {
      abbreviation: 'NYIL',
      name: 'Nyilwak',
    },
    {
      abbreviation: 'NYM',
      name: 'NYAMONGE',
    },
    {
      abbreviation: 'NYO',
      name: 'see NYONGA',
    },
    {
      abbreviation: 'NZE',
      name: 'NZEGA',
    },
    {
      abbreviation: 'ODLAM',
      name: 'ODLAM',
    },
    {
      abbreviation: 'ODN',
      name: 'OLDEANI',
    },
    {
      abbreviation: 'OLC',
      name: 'OLCHORO',
    },
    {
      abbreviation: 'OLD',
      name: 'OLD CONCORD',
    },
    {
      abbreviation: 'OLDE',
      name: 'Oldergesi',
    },
    {
      abbreviation: 'OLDF',
      name: 'Old Fangak',
    },
    {
      abbreviation: 'OLKI',
      name: 'Ol Kiombo',
    },
    {
      abbreviation: 'OLKU',
      name: 'Ol Kurruk Mara',
    },
    {
      abbreviation: 'OLL',
      name: 'OLOLOSOKWAN',
    },
    {
      abbreviation: 'OLM',
      name: 'OLEMILEI',
    },
    {
      abbreviation: 'OPERO',
      name: 'OPERO',
    },
    {
      abbreviation: 'OPK',
      name: 'OLEPARKASHI',
    },
    {
      abbreviation: 'OPR',
      name: 'OLEPIRIK',
    },
    {
      abbreviation: 'ORIN',
      name: 'Oriny',
    },
    {
      abbreviation: 'ORK',
      name: 'ORKESSUMET',
    },
    {
      abbreviation: 'ORUS',
      name: 'Orus',
    },
    {
      abbreviation: 'PABU',
      name: 'Pabuong',
    },
    {
      abbreviation: 'PADA',
      name: 'Padak',
    },
    {
      abbreviation: 'PADI',
      name: 'Padit',
    },
    {
      abbreviation: 'PAG1',
      name: 'Pagil (1)',
    },
    {
      abbreviation: 'PAGL',
      name: 'Pagol',
    },
    {
      abbreviation: 'PAGO',
      name: 'Pagor',
    },
    {
      abbreviation: 'PAGU',
      name: 'Paguir',
    },
    {
      abbreviation: 'PAJU',
      name: 'Pajut',
    },
    {
      abbreviation: 'PAKU',
      name: 'Pakuba',
    },
    {
      abbreviation: 'PALU',
      name: 'Paluer',
    },
    {
      abbreviation: 'PANT',
      name: 'Pantit',
    },
    {
      abbreviation: 'PANY',
      name: 'Panyagor',
    },
    {
      abbreviation: 'PARAA',
      name: 'Paraa',
    },
    {
      abbreviation: 'PARA',
      name: 'Parajok',
    },
    {
      abbreviation: 'PARI',
      name: 'Pariang',
    },
    {
      abbreviation: 'PARIN',
      name: 'RPt FIR NBI - MWA',
    },
    {
      abbreviation: 'PASAN',
      name: 'PASAN',
    },
    {
      abbreviation: 'PATAR',
      name: 'PATAR',
    },
    {
      abbreviation: 'PAYU',
      name: 'Payuer',
    },
    {
      abbreviation: 'PB',
      name: 'PB FORMER NDB',
    },
    {
      abbreviation: 'PBA',
      name: 'PEMBA (MOZAMB)',
    },
    {
      abbreviation: 'PEM',
      name: 'PEMBA',
    },
    {
      abbreviation: 'PEMM',
      name: 'Pemba-Mozambique',
    },
    {
      abbreviation: 'PGK1',
      name: 'Pgk1  Way point Pagak',
    },
    {
      abbreviation: 'PGK2',
      name: 'Pgk2 Waypoint Pagak',
    },
    {
      abbreviation: 'PIA',
      name: 'PIAYA',
    },
    {
      abbreviation: 'PIER',
      name: 'Pieri',
    },
    {
      abbreviation: 'PIN',
      name: 'PINYIN',
    },
    {
      abbreviation: 'POCH',
      name: 'Pochalla',
    },
    {
      abbreviation: 'PULM',
      name: 'Pulmok',
    },
    {
      abbreviation: 'RAJA',
      name: 'Raja',
    },
    {
      abbreviation: 'RAS',
      name: 'RASKUTANI',
    },
    {
      abbreviation: 'RIC',
      name: 'RICE see Mbarali',
    },
    {
      abbreviation: 'RIER',
      name: 'Rier',
    },
    {
      abbreviation: 'RKM',
      name: 'RUKOMA',
    },
    {
      abbreviation: 'RUA',
      name: 'RUAHA  ( Msembe )',
    },
    {
      abbreviation: 'RUB',
      name: 'RUBONDO',
    },
    {
      abbreviation: 'RUD',
      name: 'RUDI',
    },
    {
      abbreviation: 'RUDOL',
      name: 'Rudol',
    },
    {
      abbreviation: 'RUM',
      name: 'RUVU MAASAI',
    },
    {
      abbreviation: 'RUMB',
      name: 'Rumbek',
    },
    {
      abbreviation: 'RUN',
      name: 'RUNGWA',
    },
    {
      abbreviation: 'RUO',
      name: 'RUO ????',
    },
    {
      abbreviation: 'RUSI',
      name: 'Rusinga',
    },
    {
      abbreviation: 'RUTS',
      name: 'Rutshuru',
    },
    {
      abbreviation: 'RUV',
      name: 'RUVU REMITI',
    },
    {
      abbreviation: 'SAA',
      name: 'Saadani',
    },
    {
      abbreviation: 'SACC',
      name: 'Sacco Uein',
    },
    {
      abbreviation: 'SAM',
      name: 'SAME',
    },
    {
      abbreviation: 'SAMB',
      name: 'Samburu South',
    },
    {
      abbreviation: 'SAN',
      name: 'SANJAN  (OLD)',
    },
    {
      abbreviation: 'SARH',
      name: 'SARH',
    },
    {
      abbreviation: 'SEGE',
      name: 'Segel',
    },
    {
      abbreviation: 'SEML',
      name: 'Semliki Lodge',
    },
    {
      abbreviation: 'SEN',
      name: 'SENGEREMA',
    },
    {
      abbreviation: 'SER',
      name: 'SERONERA',
    },
    {
      abbreviation: 'SGE',
      name: 'SAMUNGE',
    },
    {
      abbreviation: 'SHALA',
      name: 'SHALA',
    },
    {
      abbreviation: 'SHI',
      name: 'SHIRATI',
    },
    {
      abbreviation: 'SHU',
      name: 'SHUNGA',
    },
    {
      abbreviation: 'SHY',
      name: 'SHINYANGA',
    },
    {
      abbreviation: 'SIAN',
      name: 'SIANA',
    },
    {
      abbreviation: 'SIK',
      name: 'SIKONGE',
    },
    {
      abbreviation: 'SIM',
      name: 'SIMBANGURU  (OLD)',
    },
    {
      abbreviation: 'SIMI',
      name: 'Simisini - Kisangani',
    },
    {
      abbreviation: 'SIN',
      name: 'SINGIDA',
    },
    {
      abbreviation: 'SIPKI',
      name: 'SIPKI',
    },
    {
      abbreviation: 'SIR',
      name: 'SIRE',
    },
    {
      abbreviation: 'SMJ',
      name: 'SIMANJIRO',
    },
    {
      abbreviation: 'SMV',
      name: 'SUMVE',
    },
    {
      abbreviation: 'SOL',
      name: 'SOLWARAMBO',
    },
    {
      abbreviation: 'SOLO',
      name: 'Sololo',
    },
    {
      abbreviation: 'SON',
      name: 'SONGEA',
    },
    {
      abbreviation: 'SORO',
      name: 'Soroti',
    },
    {
      abbreviation: 'STG',
      name: 'STIEGLERS GORGE',
    },
    {
      abbreviation: 'SUM',
      name: 'Sumbawanga',
    },
    {
      abbreviation: 'TAB',
      name: 'TABORA',
    },
    {
      abbreviation: 'TAKA',
      name: 'Takaba',
    },
    {
      abbreviation: 'TAM',
      name: 'Tam',
    },
    {
      abbreviation: 'TAN',
      name: 'Tanga',
    },
    {
      abbreviation: 'TANGE',
      name: 'Tangel',
    },
    {
      abbreviation: 'TANG',
      name: 'Tangal',
    },
    {
      abbreviation: 'TANY',
      name: 'Tanyang',
    },
    {
      abbreviation: 'TAR',
      name: 'Tarime',
    },
    {
      abbreviation: 'TARDO',
      name: 'KIL TMA DOD - ARU',
    },
    {
      abbreviation: 'TARMZ',
      name: 'KIL TMA ARU - MWA',
    },
    {
      abbreviation: 'TCHA',
      name: 'Tchabi',
    },
    {
      abbreviation: 'TDADO',
      name: 'DAR TMA DAR - DOD',
    },
    {
      abbreviation: 'TDAIR',
      name: 'DAR TMA DAR - IRI',
    },
    {
      abbreviation: 'TDAMA',
      name: 'DAR TMA DAR - MAKTAU',
    },
    {
      abbreviation: 'TDAMB',
      name: 'DAR TMA DAR - MBY',
    },
    {
      abbreviation: 'TDAMQ',
      name: 'DAR TMA DAR - MBESA',
    },
    {
      abbreviation: 'TDONB',
      name: 'KIL TMA DOD - NBI',
    },
    {
      abbreviation: 'TER',
      name: 'TERET       ?',
    },
    {
      abbreviation: 'THAR',
      name: 'TharJath',
    },
    {
      abbreviation: 'THIE',
      name: 'Thiel',
    },
    {
      abbreviation: 'THIT',
      name: 'Thiet',
    },
    {
      abbreviation: 'THOC',
      name: 'Thockchak',
    },
    {
      abbreviation: 'THOK',
      name: 'Thokchak',
    },
    {
      abbreviation: 'THON',
      name: 'Thonyor',
    },
    {
      abbreviation: 'TIER',
      name: 'Tieraliet',
    },
    {
      abbreviation: 'TIN',
      name: 'TINGI',
    },
    {
      abbreviation: 'TIND',
      name: 'Tinderet',
    },
    {
      abbreviation: 'TNBMA',
      name: 'NBI TMA NBO - MAKTAU',
    },
    {
      abbreviation: 'TOCH',
      name: 'Toch',
    },
    {
      abbreviation: 'TODR',
      name: 'Todro',
    },
    {
      abbreviation: 'TONG',
      name: 'Tonga',
    },
    {
      abbreviation: 'TONJ',
      name: 'Tonj',
    },
    {
      abbreviation: 'TORI',
      name: 'Torit',
    },
    {
      abbreviation: 'TORNO',
      name: 'TORNO',
    },
    {
      abbreviation: 'TORO',
      name: 'Tororo',
    },
    {
      abbreviation: 'TPDD',
      name: 'TPt  DOD - DAR',
    },
    {
      abbreviation: 'TPID',
      name: 'TPt  IRI - DAR',
    },
    {
      abbreviation: 'TPKK',
      name: 'TPt  Kakondo',
    },
    {
      abbreviation: 'TPLNE',
      name: 'TPt Lake Victoria NE',
    },
    {
      abbreviation: 'TPLNW',
      name: 'TPt Lake Victoria NW',
    },
    {
      abbreviation: 'TPLV',
      name: 'TPt Lake Victoria SW',
    },
    {
      abbreviation: 'TPMD',
      name: 'TPt  MBY - DAR',
    },
    {
      abbreviation: 'TPML',
      name: 'Tpt Mbeya Liuli',
    },
    {
      abbreviation: 'TRA',
      name: 'TARANGIRE',
    },
    {
      abbreviation: 'TRN',
      name: 'TURIANI  (MTIBWA)',
    },
    {
      abbreviation: 'TUMB',
      name: 'Tumbura',
    },
    {
      abbreviation: 'TUN',
      name: 'TUNDURU',
    },
    {
      abbreviation: 'TUR',
      name: 'TURA',
    },
    {
      abbreviation: 'TURA',
      name: 'Turalei',
    },
    {
      abbreviation: 'UKE',
      name: 'UKEREWE',
    },
    {
      abbreviation: 'UKUN',
      name: 'Ukunda',
    },
    {
      abbreviation: 'UKW',
      name: 'UKWAHERI',
    },
    {
      abbreviation: 'UPA',
      name: 'UPAGAMA',
    },
    {
      abbreviation: 'URA',
      name: 'URAMBO',
    },
    {
      abbreviation: 'USA',
      name: 'USANGU  Out of use',
    },
    {
      abbreviation: 'USH',
      name: 'USHIROMBO',
    },
    {
      abbreviation: 'UTE',
      name: 'UTETE',
    },
    {
      abbreviation: 'UVI',
      name: 'UVINZA',
    },
    {
      abbreviation: 'UVUKO',
      name: 'RPt FIR DAR - MSA',
    },
    {
      abbreviation: 'VFA',
      name: 'VICTORIA FALLS',
    },
    {
      abbreviation: 'VOI',
      name: 'Voi',
    },
    {
      abbreviation: 'VOIP',
      name: 'Voi Park',
    },
    {
      abbreviation: 'W1',
      name: 'West 1',
    },
    {
      abbreviation: 'W2',
      name: 'West 2',
    },
    {
      abbreviation: 'WAAJ',
      name: 'Waajid',
    },
    {
      abbreviation: 'WAAT',
      name: 'Waat',
    },
    {
      abbreviation: 'WADE',
      name: 'Wadega',
    },
    {
      abbreviation: 'WAJM',
      name: 'Wajir Military',
    },
    {
      abbreviation: 'WALG',
      name: 'Walgak',
    },
    {
      abbreviation: 'WAND',
      name: 'Wanding',
    },
    {
      abbreviation: 'WATS',
      name: 'Watsa',
    },
    {
      abbreviation: 'WAU',
      name: 'Wau',
    },
    {
      abbreviation: 'WAV',
      name: 'WAV',
    },
    {
      abbreviation: 'WERK',
      name: 'Werkok',
    },
    {
      abbreviation: 'WICH',
      name: 'Wichok',
    },
    {
      abbreviation: 'WIL',
      name: "Wilson - don't use, use Nairobi Wilson",
    },
    {
      abbreviation: 'WOT',
      name: 'WOTTA',
    },
    {
      abbreviation: 'WULL',
      name: 'Wullu',
    },
    {
      abbreviation: 'WUNL',
      name: 'Wunlam',
    },
    {
      abbreviation: 'YABU',
      name: 'Yabus',
    },
    {
      abbreviation: 'YAI',
      name: 'YAIDA',
    },
    {
      abbreviation: 'YAMB',
      name: 'Yambio',
    },
    {
      abbreviation: 'YEI',
      name: 'Yei',
    },
    {
      abbreviation: 'YIRO',
      name: 'Yirol',
    },
    {
      abbreviation: 'YUAI',
      name: 'Yuai',
    },
    {
      abbreviation: 'ZAN',
      name: 'ZANZIBAR',
    },
    {
      abbreviation: 'ZEMI',
      name: 'Zemio',
    },
    {
      abbreviation: 'FZAB',
      name: 'Ndolo, Kinshasa',
    },
    {
      abbreviation: 'BANA',
      name: 'Bangadi',
    },
    {
      abbreviation: 'KWAY',
      name: 'Kajj Oneway',
    },
    {
      abbreviation: 'KONE',
      name: 'KONE',
    },
    {
      abbreviation: 'ANGO',
      name: 'Ango',
    },
    {
      abbreviation: 'IBBA',
      name: 'Ibba',
    },
    {
      abbreviation: 'AMAD',
      name: 'Amadi',
    },
    {
      abbreviation: 'BAND',
      name: 'Banda',
    },
    {
      abbreviation: 'BOND',
      name: 'Bondo',
    },
    {
      abbreviation: 'BUTC',
      name: 'Buta',
    },
    {
      abbreviation: 'NYIN',
      name: 'Nyinbuli',
    },
    {
      abbreviation: 'NGIL',
      name: 'Ngilima',
    },
    {
      abbreviation: 'DORO',
      name: 'Doro (Maban)',
    },
    {
      abbreviation: 'BAFW',
      name: 'Bafwasende',
    },
    {
      abbreviation: 'MUGB',
      name: 'Mugbere',
    },
    {
      abbreviation: 'OLSE',
      name: 'Ol Seki',
    },
    {
      abbreviation: 'BKV',
      name: 'Bukavu',
    },
    {
      abbreviation: 'LUBU',
      name: 'Lubutu',
    },
    {
      abbreviation: 'MAHV',
      name: 'Mahagi Ville',
    },
    {
      abbreviation: 'MUNB',
      name: 'Mungbere',
    },
    {
      abbreviation: 'AMADI',
      name: 'Amadi',
    },
    {
      abbreviation: 'ZOBI',
      name: 'Zobia',
    },
    {
      abbreviation: 'YIDA',
      name: 'Yida',
    },
    {
      abbreviation: 'NIAN',
      name: 'NIANGARA',
    },
    {
      abbreviation: 'MARO',
      name: 'Marour',
    },
    {
      abbreviation: 'BILI',
      name: 'Bili',
    },
    {
      abbreviation: 'NALOS',
      name: 'NALOS',
    },
    {
      abbreviation: 'OVELA',
      name: 'OVELA',
    },
    {
      abbreviation: 'CAWA',
      name: 'Kocho',
    },
    {
      abbreviation: 'AKET',
      name: 'Aketi',
    },
    {
      abbreviation: 'MABA',
      name: 'Maban (Doro)',
    },
    {
      abbreviation: 'ABYE',
      name: 'Abyei',
    },
    {
      abbreviation: 'AGOK',
      name: 'Agok',
    },
    {
      abbreviation: 'OVPAP',
      name: 'OVPAP',
    },
    {
      abbreviation: 'RIA',
      name: 'Monrovia',
    },
    {
      abbreviation: 'SPRI',
      name: 'Spriggs-Payne',
    },
    {
      abbreviation: 'FAKN',
      name: 'Kruger',
    },
    {
      abbreviation: 'NELS',
      name: 'Nelspruit South Africa',
    },
    {
      abbreviation: 'MULI',
      name: 'Mulita',
    },
    {
      abbreviation: 'OOSA',
      name: 'Salalah',
    },
    {
      abbreviation: 'OOMS',
      name: 'Muscat International',
    },
    {
      abbreviation: 'VAAH',
      name: 'Sardar Vallabhbhai Patel Int',
    },
    {
      abbreviation: 'VGHS',
      name: 'Dhaka / Hazrat Shahjalal International',
    },
    {
      abbreviation: 'VYYY',
      name: 'Yangon / Mingaladon Int',
    },
    {
      abbreviation: 'WMKL',
      name: 'Langkawi International',
    },
    {
      abbreviation: 'WIDN',
      name: 'Tanjung Pinang / Raja H.Fisabill - Bintan Island A',
    },
    {
      abbreviation: 'WARR',
      name: 'Surabaya / Juanda Int.',
    },
    {
      abbreviation: 'WATT',
      name: 'Kupang - El Tari / Timor Island Airport',
    },
    {
      abbreviation: 'YPDN',
      name: 'Darwin International',
    },
    {
      abbreviation: 'YNTN',
      name: 'Normanton',
    },
    {
      abbreviation: 'YMBA',
      name: 'Mareeba',
    },
    {
      abbreviation: 'GLMR',
      name: 'Spriggs Payne',
    },
    {
      abbreviation: 'RURIT',
      name: 'RURIT',
    },
    {
      abbreviation: 'BUN74',
      name: 'BUN74',
    },
    {
      abbreviation: 'OSBID',
      name: 'OSBID',
    },
    {
      abbreviation: 'KIMA',
      name: 'Kimatong',
    },
    {
      abbreviation: 'TIMA',
      name: 'AM Timan',
    },
    {
      abbreviation: 'MONAN',
      name: 'MONAN',
    },
    {
      abbreviation: 'ZAKO',
      name: 'Zakouma',
    },
    {
      abbreviation: 'AMPER',
      name: 'AMPER',
    },
    {
      abbreviation: 'ONUDA',
      name: 'ONUDA',
    },
    {
      abbreviation: 'SSSAM',
      name: 'SS_SAM_SITE',
    },
    {
      abbreviation: 'OBO',
      name: 'Obo',
    },
    {
      abbreviation: 'RAND',
      name: 'Rand',
    },
    {
      abbreviation: 'RENK',
      name: 'RENK',
    },
    {
      abbreviation: 'DNMM',
      name: 'Lagos',
    },
    {
      abbreviation: 'FKYS',
      name: 'Yaounde',
    },
    {
      abbreviation: 'FZEA',
      name: 'Mbanddaka',
    },
    {
      abbreviation: 'GLRB',
      name: 'Monrovia Roberts',
    },
    {
      abbreviation: 'DGLE',
      name: 'Tamale',
    },
    {
      abbreviation: 'DGAA',
      name: 'ACCRA',
    },
    {
      abbreviation: 'FARM',
      name: 'Farmland',
    },
    {
      abbreviation: 'KSMX',
      name: 'Santa Maria',
    },
    {
      abbreviation: 'PHTO',
      name: 'Hilo Hawaii',
    },
    {
      abbreviation: 'PKMJ',
      name: 'Marshall Islands',
    },
    {
      abbreviation: 'YBCS',
      name: 'Cairns Airport',
    },
    {
      abbreviation: 'RIVE',
      name: 'Cesstos',
    },
    {
      abbreviation: 'FOYA',
      name: 'Foya',
    },
    {
      abbreviation: 'GRAN',
      name: 'Grandcess',
    },
    {
      abbreviation: 'GREE',
      name: 'Greenville',
    },
    {
      abbreviation: 'HARP',
      name: 'Harper / Cape Palmas',
    },
    {
      abbreviation: 'LAC',
      name: 'Lac',
    },
    {
      abbreviation: 'SAST',
      name: 'Sasstown',
    },
    {
      abbreviation: 'TAPE',
      name: 'Tapeta',
    },
    {
      abbreviation: 'VOIN',
      name: 'Voinjama / Tenebu',
    },
    {
      abbreviation: 'WAKE',
      name: 'Wakefield',
    },
    {
      abbreviation: 'YEKA',
      name: 'Yekepa',
    },
    {
      abbreviation: 'TCHI',
      name: 'Zwedru / Tchien',
    },
    {
      abbreviation: 'BBIRA',
      name: 'Bbira VRP',
    },
    {
      abbreviation: 'KABASA',
      name: 'Kabasanda VRP',
    },
    {
      abbreviation: 'KASENG',
      name: 'Kasenge VRP',
    },
    {
      abbreviation: 'SUUBI',
      name: 'Suubi VRP',
    },
    {
      abbreviation: 'WAGAGA',
      name: 'Wagagai VRP',
    },
    {
      abbreviation: 'SOWE',
      name: 'SOWE VRP',
    },
    {
      abbreviation: 'NAMBO',
      name: 'Nambole VRP',
    },
    {
      abbreviation: 'KAYU',
      name: 'Kayunga',
    },
    {
      abbreviation: 'LJA',
      name: 'LODJA',
    },
    {
      abbreviation: 'LJA',
      name: 'LODJA',
    },
    {
      abbreviation: 'GMN',
      name: 'GEMENA',
    },
    {
      abbreviation: 'OGUDI',
      name: 'OGUDI',
    },
    {
      abbreviation: 'BULNA',
      name: 'BULNA',
    },
    {
      abbreviation: 'PIPLO',
      name: 'PIPLO',
    },
    {
      abbreviation: 'ARDEX',
      name: 'ARDEX',
    },
    {
      abbreviation: 'POLTO',
      name: 'POLTO',
    },
    {
      abbreviation: 'ONESI',
      name: 'ONESI',
    },
    {
      abbreviation: 'MEGOT',
      name: 'MEGOT',
    },
    {
      abbreviation: 'BATVU',
      name: 'BATVU',
    },
    {
      abbreviation: 'RALIN',
      name: 'RALIN',
    },
  ];

  getAllFlights(): Observable<Array<Airstrip>> {
    return of(this.airstrips);
  }
}
