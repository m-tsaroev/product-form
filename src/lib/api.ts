import axios, { type CreateAxiosDefaults } from 'axios'

const options: CreateAxiosDefaults = {
	baseURL: `${process.env.SERVER_URL}/api/v1/nomenclature/?token=af1874616430e04cfd4bce30035789907e899fc7c3a1a4bb27254828ff304a77`,
	headers: {
		'Content-Type': 'application/json'
	}
}

export const nomenclaureAxios = axios.create(options)
