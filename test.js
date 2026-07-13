// this is just the file for you to track on the things that you want to build 

const response = {
    "data": {
        "subscription": 5600
    }
}

const {data: {subscription}} = response

console.log(subscription)