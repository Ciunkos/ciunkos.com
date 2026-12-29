import { projects } from 'resume'
import data from 'projects'

const apps = projects.reduce(
  (acc, curr) => ({
    ...acc,
    [curr.key]: {
      ...curr,
      ...data[curr.key]
    }
  }),
  {}
)

const {
  sandtime,
  koronaKrulow,
  promegle,
  testyPrawoJazdy,
  kwejk,
  ratingSpeed,
  iAmRich,

  storePro,
  musicTube,
  pogaduszki,
  apkaTv,

  classicGames
} = apps

export default {
  sandtime,
  koronaKrulow,
  promegle: {
    ...promegle,
    description:
      'Promegle was a Windows Phone and web client for Omegle. It paired strangers for one-to-one chats and let you keep several conversations open at once. I built the React interface and the WebRTC video calling system. The screenshots below show the original phone app.'
  },
  testyPrawoJazdy,
  kwejk,
  ratingSpeed,
  iAmRich,

  storePro,
  musicTube,
  pogaduszki,
  apkaTv,

  classicGames
}
