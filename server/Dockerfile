# Use an official Node.js runtime as a parent image
FROM node:20-alpine

# Install OpenSSL for Prisma
RUN apk add --no-cache openssl

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install any needed packages
RUN npm install

# Copy the rest of the application code FIRST
COPY . .

# Now, specifically copy prisma stuff to ensure it's there
COPY prisma ./prisma/

# Generate Prisma Client
RUN npx prisma generate

# Make port 5000 available to the world outside this container
EXPOSE 5000

# Define the command to run the app
CMD [ "node", "index.js" ]
