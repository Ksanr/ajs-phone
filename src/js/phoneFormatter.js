export default function formatPhone(phone) {
  // Извлекаем все цифры
  const digits = phone.replace(/\D/g, '');

  // Если 11 цифр и начинается с 7 или 8, форматируем как +7...
  if (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) {
    return `+7${digits.slice(1)}`;
  }

  // Иначе просто добавляем +
  return `+${digits}`;
}