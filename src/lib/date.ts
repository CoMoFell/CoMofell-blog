const formatter = new Intl.DateTimeFormat('ja-JP', { dateStyle: 'long', timeZone: 'Asia/Tokyo' });

export const formatDate = (date: Date) => formatter.format(date);
