
# Use lightweight Nginx web server
FROM nginx:alpine

# Copy CloudPulse website files
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY app.js /usr/share/nginx/html/

# Expose web server port
EXPOSE 80
