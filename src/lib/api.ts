import axios, { type CreateAxiosDefaults } from 'axios'

const options: CreateAxiosDefaults = {
	baseURL: `${process.env.SERVER_URL}/api/v1/nomenclature/`,
  params: {
    token: process.env.TOKEN
  },
	headers: {
		'Content-Type': 'application/json'
	}
}

export const nomenclatureAxios = axios.create(options)
