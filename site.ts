export const site = {
 name:'MF India', tagline:'Cure with Care', url:process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mfindiagroup.in',
 email:'info@mfindiagroup.in', phones:['+91 8750461662','+91 9310684691'],
 whatsapp:(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918750461662').replace(/\D/g,'')
};
