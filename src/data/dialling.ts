// Country dialling codes for phone fields. The first group is where most clients call from; the rest are A to Z.
export type Dial = [flag: string, code: string, country: string];
export const top: Dial[] = [
  ['🇬🇧', '+44', 'United Kingdom'], ['🇭🇰', '+852', 'Hong Kong'], ['🇨🇳', '+86', 'China'], ['🇺🇸', '+1', 'United States'], ['🇨🇦', '+1', 'Canada'],
  ['🇦🇪', '+971', 'United Arab Emirates'], ['🇸🇬', '+65', 'Singapore'], ['🇨🇭', '+41', 'Switzerland'], ['🇫🇷', '+33', 'France'], ['🇲🇨', '+377', 'Monaco'],
];
export const rest: Dial[] = [
  ['🇦🇷', '+54', 'Argentina'], ['🇦🇺', '+61', 'Australia'], ['🇦🇹', '+43', 'Austria'], ['🇧🇭', '+973', 'Bahrain'], ['🇧🇪', '+32', 'Belgium'],
  ['🇧🇷', '+55', 'Brazil'], ['🇧🇬', '+359', 'Bulgaria'], ['🇨🇱', '+56', 'Chile'], ['🇨🇴', '+57', 'Colombia'], ['🇭🇷', '+385', 'Croatia'],
  ['🇨🇾', '+357', 'Cyprus'], ['🇨🇿', '+420', 'Czechia'], ['🇩🇰', '+45', 'Denmark'], ['🇪🇬', '+20', 'Egypt'], ['🇪🇪', '+372', 'Estonia'],
  ['🇫🇮', '+358', 'Finland'], ['🇩🇪', '+49', 'Germany'], ['🇬🇮', '+350', 'Gibraltar'], ['🇬🇷', '+30', 'Greece'], ['🇬🇬', '+44', 'Guernsey'],
  ['🇭🇺', '+36', 'Hungary'], ['🇮🇸', '+354', 'Iceland'], ['🇮🇳', '+91', 'India'], ['🇮🇩', '+62', 'Indonesia'], ['🇮🇪', '+353', 'Ireland'],
  ['🇮🇲', '+44', 'Isle of Man'], ['🇮🇱', '+972', 'Israel'], ['🇮🇹', '+39', 'Italy'], ['🇯🇵', '+81', 'Japan'], ['🇯🇪', '+44', 'Jersey'],
  ['🇯🇴', '+962', 'Jordan'], ['🇰🇿', '+7', 'Kazakhstan'], ['🇰🇪', '+254', 'Kenya'], ['🇰🇼', '+965', 'Kuwait'], ['🇱🇻', '+371', 'Latvia'],
  ['🇱🇧', '+961', 'Lebanon'], ['🇱🇮', '+423', 'Liechtenstein'], ['🇱🇹', '+370', 'Lithuania'], ['🇱🇺', '+352', 'Luxembourg'], ['🇲🇴', '+853', 'Macau'],
  ['🇲🇾', '+60', 'Malaysia'], ['🇲🇻', '+960', 'Maldives'], ['🇲🇹', '+356', 'Malta'], ['🇲🇺', '+230', 'Mauritius'], ['🇲🇽', '+52', 'Mexico'],
  ['🇲🇦', '+212', 'Morocco'], ['🇳🇱', '+31', 'Netherlands'], ['🇳🇿', '+64', 'New Zealand'], ['🇳🇬', '+234', 'Nigeria'], ['🇳🇴', '+47', 'Norway'],
  ['🇴🇲', '+968', 'Oman'], ['🇵🇰', '+92', 'Pakistan'], ['🇵🇭', '+63', 'Philippines'], ['🇵🇱', '+48', 'Poland'], ['🇵🇹', '+351', 'Portugal'],
  ['🇶🇦', '+974', 'Qatar'], ['🇷🇴', '+40', 'Romania'], ['🇸🇦', '+966', 'Saudi Arabia'], ['🇷🇸', '+381', 'Serbia'], ['🇸🇨', '+248', 'Seychelles'],
  ['🇸🇰', '+421', 'Slovakia'], ['🇸🇮', '+386', 'Slovenia'], ['🇿🇦', '+27', 'South Africa'], ['🇰🇷', '+82', 'South Korea'], ['🇪🇸', '+34', 'Spain'],
  ['🇱🇰', '+94', 'Sri Lanka'], ['🇸🇪', '+46', 'Sweden'], ['🇹🇼', '+886', 'Taiwan'], ['🇹🇭', '+66', 'Thailand'], ['🇹🇷', '+90', 'Türkiye'],
  ['🇺🇦', '+380', 'Ukraine'], ['🇺🇾', '+598', 'Uruguay'], ['🇻🇳', '+84', 'Vietnam'],
];
