// Always UK time: the server's clock may be UTC​

const day = new Intl.DateTimeFormat('en-GB', {​

timeZone: 'Europe/London',​

weekday: 'short', day: 'numeric', month: 'short',​

hour: '2-digit', minute: '2-digit',​

})​

const time = new Intl.DateTimeFormat('en-GB', {​

timeZone: 'Europe/London',​

hour: '2-digit', minute: '2-digit',​

})​

​

export function formatSlot(start: Date, end: Date) {​

return `${day.format(start)}–${time.format(end)}`​

}​