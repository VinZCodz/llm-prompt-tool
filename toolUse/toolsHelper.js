import { tavily } from "@tavily/core";

const tvly = new tavily({ apiKey: process.env.TVLY_API_KEY, max_results: 1});

export const getTemperature = async (location) => {
    const response = await tvly.search(`Whats the temperature at ${location}`);
    return response.results.map(_=>_.content).join("\n");
}

export const getWeatherCondition = async (location) => {
    const response = await tvly.search(`Whats the Weather Condition at ${location}`);
    return response.results.map(_=>_.content).join("\n");
}


//Boiler Plate for tool declaration. 
export const tools = [
    {
        "type": "function",
        "function": {
            "name": "getTemperature",
            "description": "Get the temperature for a given location",
            "parameters": {
                "type": "object",
                "properties": {
                    "location": {
                        "type": "string",
                        "description": "The name of the city",
                    }
                },
                "required": ["location"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "getWeatherCondition",
            "description": "Get the weather condition for a given location",
            "parameters": {
                "type": "object",
                "properties": {
                    "location": {
                        "type": "string",
                        "description": "The name of the city",
                    }
                },
                "required": ["location"],
            },
        },
    }
];

export const availableFunctions = {
    getTemperature,
    getWeatherCondition,
};