import { APIGatewayProxyHandler } from 'aws-lambda';
import 'dotenv/config'
import { Order } from '@kibocommerce/rest-sdk/clients/Commerce'
import axios from 'axios';
import config from '../config';

interface Message {
  messageType: string;
  message: string
}

type ValidationResponse = {
  validationId: string;
  validatorName: string;
  validatorType: "Fraud";
  status: "Pass" | "Review" | "Fail";
  createdDate: string; // ISO 8601 string format
  messages: Message[];
};

export const main: APIGatewayProxyHandler = async (event) => {
  try {
    let response: ValidationResponse = {
      "validationId": "orderValidatorStarterKit",
      "validatorName": "orderValidatorStarterKit",
      "validatorType": "Fraud",
      "status": "Pass",
      "createdDate": new Date().toISOString(),
      "messages": [
        { messageType: 'notification', message: 'No issues' }
      ]
    }

    const order: Order = event.body ? JSON.parse(event.body) : {};

    response = await processResponse(response, order);
 
    return {
      statusCode: 200,
      body: JSON.stringify(response),
    };

  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal server error' }),
    };
  }
};

async function processResponse(response: ValidationResponse, order: Order) {
  try {
    console.log("Validating Order",order.id);
    const { url: apiUrl, timeout } = config.fraudValidationApi;
    const apiResponse = await axios.post(apiUrl, order, { timeout });
    
    if (apiResponse.data) {
      response = { ...response, ...apiResponse.data };
    }
    
    return response;
  } catch (error) {
    console.error('Error calling validation API:', error);
    response.messages.push({
      messageType: 'error',
      message: 'Error during fraud validation check'
    });
    response.status = 'Review';
    return response;
  }
}

