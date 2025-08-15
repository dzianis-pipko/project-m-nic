export const formatDate = (dateString: string): string => {
	const months = [
		'января',
		'февраля',
		'марта',
		'апреля',
		'мая',
		'июня',
		'июля',
		'августа',
		'сентября',
		'октября',
		'ноября',
		'декабря',
	]

	const date = new Date(dateString)
	const day = date.getDate()
	const month = months[date.getMonth()]
	const year = date.getFullYear()
	let hours = date.getHours()
	let minutes = date.getMinutes()

	// Добавляем ведущий ноль, если минуты однозначные (например, 12:05 вместо 12:5)
	const minutesFormatted = minutes < 10 ? `0${minutes}` : `${minutes}`

	// Определяем формат времени: утро/день/вечер/ночь
	let timeFormat = 'в'
	if (hours >= 12 && hours < 18) {
		timeFormat += ' день'
	} else if (hours >= 18 && hours < 24) {
		timeFormat += ' вечер'
	} else if (hours >= 0 && hours < 6) {
		timeFormat += ' ночь'
	} else {
		timeFormat += ' утро'
	}

	// Приводим часы к 12-часовому формату
	if (hours > 12) {
		hours -= 12
	} else if (hours === 0) {
		hours = 12
	}

	// Формируем строку с датой и временем
	const formattedDate = `${day} ${month} ${year} г. ${timeFormat} ${hours}:${minutesFormatted}`
	return formattedDate
}

export function formatDateToRussianLong(dateString: string): string {
	const months: string[] = [
		'января',
		'февраля',
		'марта',
		'апреля',
		'мая',
		'июня',
		'июля',
		'августа',
		'сентября',
		'октября',
		'ноября',
		'декабря',
	]

	const date = new Date(dateString)
	const day = date.getDate()
	const month = months[date.getMonth()]
	const year = date.getFullYear()
	const hours = date.getHours()
	const minutes = date.getMinutes()

	return `${day} ${month} ${year} г. в ${hours}:${
		minutes < 10 ? '0' + minutes : minutes
	}`
}

