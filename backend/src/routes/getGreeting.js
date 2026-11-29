const GREETING = 'Hello MoocFi!';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
