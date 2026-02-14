module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.on('join_request_room', (requestId) => {
            socket.join(requestId);
            console.log(`User joined room: ${requestId}`);
        });

        socket.on('send_message', (data) => {
            // data: { requestId, senderId, senderName, message }
            io.to(data.requestId).emit('receive_message', data);
        });

        socket.on('status_update', (data) => {
            // data: { requestId, status }
            io.emit('request_status_update', data);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected');
        });
    });
};
