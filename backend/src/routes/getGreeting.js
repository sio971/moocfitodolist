const GREETING = 'Hello MoocFi On Render !!!';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
