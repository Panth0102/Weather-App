var temp_c = 0;
var temp_city = 'Gandhinagar';
var time = '';
var cond = '';

// Function to get weather-based background using verified weather-specific images
function getWeatherBackground(condition, isDay) {
    const conditionLower = condition.toLowerCase();

    // Verified weather-specific Unsplash images - all 1920x1080 for consistency
    let backgroundImage = '';

    if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
        if (isDay) {
            // Perfect clear blue sunny sky
            backgroundImage = 'https://images.unsplash.com/photo-1592698117601-70c282996f9c?w=1920&h=1080&fit=crop&crop=center';
        } else {
            // Clear starry night sky
            backgroundImage = 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=1920&h=1080&fit=crop&crop=center';
        }
    } else if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
        if (isDay) {
            // Heavy rain with dark clouds
            backgroundImage = 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=1920&h=1080&fit=crop&crop=center';
        } else {
            // Rainy night scene
            backgroundImage = 'https://images.unsplash.com/photo-1493314894560-5c412a56c17c?w=1920&h=1080&fit=crop&crop=center';
        }
    } else if (conditionLower.includes('snow')) {
        // Snowy winter landscape with falling snow
        backgroundImage = 'https://plus.unsplash.com/premium_photo-1726994887025-b91b0362b297?w=1920&h=1080&fit=crop&crop=center';
    } else if (conditionLower.includes('overcast')) {
        // Complete overcast gray sky
        backgroundImage = 'https://images.unsplash.com/photo-1484291704816-654a85f64ff3?w=1920&h=1080&fit=crop&crop=center';
    } else if (conditionLower.includes('partly cloudy')) {
        if (isDay) {
            // Blue sky with scattered white clouds
            backgroundImage = 'https://images.unsplash.com/photo-1722385181797-49a9d686a62b?w=1920&h=1080&fit=crop&crop=center';
        } else {
            // Night sky with moon and clouds
            backgroundImage = 'https://images.unsplash.com/photo-1621312877863-f658f3d708df?w=1920&h=1080&fit=crop&crop=center';
        }
    } else if (conditionLower.includes('cloud')) {
        // Cloudy sky with gray clouds
        backgroundImage = 'https://images.unsplash.com/photo-1484291704816-654a85f64ff3?w=1920&h=1080&fit=crop&crop=center';
    } else if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
        // Dark dramatic storm clouds
        backgroundImage = 'https://images.unsplash.com/photo-1631344511412-ddcd74882849?w=1920&h=1080&fit=crop&crop=center';
    } else if (conditionLower.includes('fog') || conditionLower.includes('mist')) {
        // Misty foggy landscape
        backgroundImage = 'https://images.unsplash.com/photo-1667332681977-be958c3a3345?w=1920&h=1080&fit=crop&crop=center';
    } else if (conditionLower.includes('sleet')) {
        // Icy winter conditions
        backgroundImage = 'https://images.unsplash.com/photo-1484278786775-527ac0d0b608?w=1920&h=1080&fit=crop&crop=center';
    }

    // Default to sunny day or clear night if no match found
    if (!backgroundImage) {
        backgroundImage = isDay ?
            'https://images.unsplash.com/photo-1592698117601-70c282996f9c?w=1920&h=1080&fit=crop&crop=center' :
            'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=1920&h=1080&fit=crop&crop=center';
    }

    return backgroundImage;
}

// Function to get weather icon
function getWeatherIcon(condition) {
    const conditionLower = condition.toLowerCase();

    if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
        return '☀️';
    } else if (conditionLower.includes('rain')) {
        return '🌧️';
    } else if (conditionLower.includes('drizzle')) {
        return '🌦️';
    } else if (conditionLower.includes('snow')) {
        return '❄️';
    } else if (conditionLower.includes('cloud')) {
        return '☁️';
    } else if (conditionLower.includes('overcast')) {
        return '☁️';
    } else if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
        return '⛈️';
    } else if (conditionLower.includes('fog') || conditionLower.includes('mist')) {
        return '🌫️';
    } else if (conditionLower.includes('partly cloudy')) {
        return '⛅';
    }

    return '🌤️'; // Default icon
}

function data(temp_city) {
    // Show loading state
    document.querySelector(".temp_c").innerHTML = 'Loading...';
    document.querySelector(".temp_city").innerHTML = 'Loading...';

    fetch(`https://api.weatherapi.com/v1/current.json?key=e26ee2f87b994c98863100552231608&q=${temp_city}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error('City not found');
            }
            return response.json();
        })
        .then((data2) => {
            temp_c = data2.current.temp_c;
            document.querySelector(".temp_c").innerHTML = temp_c + ' <sup>o</sup>';
            temp_city = data2.location.name;
            document.querySelector(".temp_city").innerHTML = '<b>' + temp_city + '</b>';

            // Format time better
            const lastUpdated = new Date(data2.current.last_updated);
            const formattedTime = lastUpdated.toLocaleString();
            document.querySelector(".city_time").innerHTML = 'Last updated: ' + formattedTime;

            cond = data2.current.condition.text;
            const weatherIcon = getWeatherIcon(cond);
            document.querySelector(".weather_logo").innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end;">
                <span style="font-size: 48px; line-height: 1;">${weatherIcon}</span>
                <p style="font-size: 18px; margin: 0; white-space: nowrap;">${cond}</p>
            </div>
        `;

            // Update weather details
            const cloudper = data2.current.cloud;
            document.querySelector(".cloudper").innerHTML = cloudper + '%';
            const humdper = data2.current.humidity;
            document.querySelector(".humdper").innerHTML = humdper + '%';
            const windper = data2.current.wind_kph;
            document.querySelector('.windper').innerHTML = windper + ' km/h';

            // Update background based on weather condition
            const isDay = data2.current.is_day === 1;
            const weatherBackgroundImage = getWeatherBackground(cond, isDay);
            const container = document.querySelector('.container');

            // Add loading state
            container.classList.add('loading');

            // Preload the image for smooth transition
            const img = new Image();
            img.onload = function () {
                // Remove loading state
                container.classList.remove('loading');

                // Set the background image with proper styling
                container.style.backgroundImage = `url('${weatherBackgroundImage}')`;
                container.style.backgroundSize = 'cover';
                container.style.backgroundPosition = 'center center';
                container.style.backgroundRepeat = 'no-repeat';
                container.style.backgroundAttachment = 'scroll';
            };
            img.onerror = function () {
                // Remove loading state and use fallback
                container.classList.remove('loading');
                console.warn('Failed to load weather image, using fallback');

                // Use a solid color fallback based on weather
                const fallbackColors = {
                    'sunny': 'linear-gradient(135deg, #87CEEB 0%, #4169E1 100%)',
                    'rainy': 'linear-gradient(135deg, #2C3E50 0%, #34495E 100%)',
                    'snowy': 'linear-gradient(135deg, #B0C4DE 0%, #87CEEB 100%)',
                    'cloudy': 'linear-gradient(135deg, #708090 0%, #778899 100%)',
                    'overcast': 'linear-gradient(135deg, #696969 0%, #808080 100%)',
                    'stormy': 'linear-gradient(135deg, #2F4F4F 0%, #1C1C1C 100%)',
                    'fog': 'linear-gradient(135deg, #D3D3D3 0%, #A9A9A9 100%)'
                };

                let fallbackBg = fallbackColors['sunny']; // default
                for (let weather in fallbackColors) {
                    if (conditionLower.includes(weather)) {
                        fallbackBg = fallbackColors[weather];
                        break;
                    }
                }

                container.style.background = fallbackBg;
            };
            img.src = weatherBackgroundImage;

            // Remove existing weather classes
            container.classList.remove('rainy', 'snowy', 'stormy', 'cloudy', 'sunny', 'overcast');

            // Add appropriate weather class for animations
            const conditionLower = cond.toLowerCase();
            if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
                container.classList.add('rainy');
            } else if (conditionLower.includes('snow')) {
                container.classList.add('snowy');
            } else if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
                container.classList.add('stormy');
            } else if (conditionLower.includes('overcast')) {
                container.classList.add('overcast');
            } else if (conditionLower.includes('cloud')) {
                container.classList.add('cloudy');
            } else if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
                container.classList.add('sunny');
            }

            // Clear any error messages
            document.querySelector('.city_name').style.borderColor = 'white';
        })
        .catch((error) => {
            console.error('Error fetching weather data:', error);
            document.querySelector(".temp_c").innerHTML = 'Error';
            document.querySelector(".temp_city").innerHTML = 'City not found';
            document.querySelector(".city_time").innerHTML = 'Please try again';
            document.querySelector(".weather_logo").innerHTML = '<p>❌ Unable to fetch data</p>';

            // Show error state
            document.querySelector('.city_name').style.borderColor = '#ff6b6b';
        });
}

// Initialize the app
data(temp_city);

// Search functionality
document.querySelector(".search_city").addEventListener('click', () => {
    const cityInput = document.querySelector('.city_name');
    const cityName = cityInput.value.trim();

    if (cityName) {
        data(cityName);
        cityInput.value = ''; // Clear input after search
    }
});

// Allow Enter key to search
document.querySelector('.city_name').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const cityName = e.target.value.trim();
        if (cityName) {
            data(cityName);
            e.target.value = ''; // Clear input after search
        }
    }
});

// City list click handlers
document.querySelectorAll('.city_list p').forEach(city => {
    city.addEventListener('click', function () {
        let selectedCity = this.getAttribute('data-value');
        data(selectedCity);

        // Add visual feedback
        document.querySelectorAll('.city_list p').forEach(c => c.style.backgroundColor = 'transparent');
        this.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';

        setTimeout(() => {
            this.style.backgroundColor = 'transparent';
        }, 1000);
    });
});

// Add hover effects for city list
document.querySelectorAll('.city_list p').forEach(city => {
    city.addEventListener('mouseenter', function () {
        this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        this.style.cursor = 'pointer';
    });

    city.addEventListener('mouseleave', function () {
        this.style.backgroundColor = 'transparent';
    });
});