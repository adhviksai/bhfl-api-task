const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.status(200).send('BFHL API is running. Use POST method on /bfhl');
});


app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                user_id: "adhvik_sai_08042004",
                message: "Invalid input: 'data' must be an array."
            });
        }

        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        let alphabet_string = "";

        data.forEach(item => {
            if (!isNaN(item) && item !== "" && item !== null) { 
                const num = Number(item);
                if (num % 2 === 0) {
                    even_numbers.push(String(item));
                } else {
                    odd_numbers.push(String(item));
                }
                sum += num;
            } else if (typeof item === 'string' && /^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase());
                alphabet_string += item;
            } else if (typeof item === 'string') {
                special_characters.push(item);
            }
        });

        let concat_string = "";
        const reversed_str = alphabet_string.split('').reverse().join('');
        for (let i = 0; i < reversed_str.length; i++) {
            if (i % 2 === 0) {
                concat_string += reversed_str[i].toUpperCase();
            } else {
                concat_string += reversed_str[i].toLowerCase();
            }
        }

        const response = {
            is_success: true,
            user_id: "adhvik_sai_08042004",
            email: "adhvik.sai@example.com",
            roll_number: "22BCE1733",
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: String(sum), 
            concat_string
        };

        res.status(200).json(response);

    } catch (error) {
        res.status(500).json({
            is_success: false,
            user_id: "adhvik_sai_08042004",
            message: error.message
        });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
