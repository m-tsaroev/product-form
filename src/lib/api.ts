import axios, { type CreateAxiosDefaults } from 'axios'

const options: CreateAxiosDefaults = {
	baseURL: `/api/v1/nomenclature`,
	params: {
		token: process.env.TOKEN
	},
	headers: {
		'Content-Type': 'application/json'
	}
}

export const nomenclaureAxios = axios.create(options)
