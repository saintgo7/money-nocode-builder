import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

interface User {
  id: string;
  name: string;
  color: string;
}

interface CursorPosition {
  x: number;
  y: number;
  file: string;
}

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
})
export class CollaborationGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger = new Logger(CollaborationGateway.name);
  private projectUsers = new Map<string, Map<string, User>>();

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);

    // Remove user from all projects
    for (const [projectId, users] of this.projectUsers.entries()) {
      users.delete(client.id);
      this.server.to(projectId).emit('user:left', {
        userId: client.id,
      });
    }
  }

  @SubscribeMessage('project:join')
  handleJoinProject(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { projectId: string; user: User }
  ) {
    const { projectId, user } = data;

    client.join(projectId);

    if (!this.projectUsers.has(projectId)) {
      this.projectUsers.set(projectId, new Map());
    }

    this.projectUsers.get(projectId)!.set(client.id, user);

    // Notify others
    client.to(projectId).emit('user:joined', {
      userId: client.id,
      user,
    });

    // Send current users to new user
    const users = Array.from(this.projectUsers.get(projectId)!.entries()).map(
      ([id, userData]) => ({
        userId: id,
        ...userData,
      })
    );

    client.emit('users:list', users.filter((u) => u.userId !== client.id));

    this.logger.log(`User ${user.name} joined project ${projectId}`);
  }

  @SubscribeMessage('project:leave')
  handleLeaveProject(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { projectId: string }
  ) {
    const { projectId } = data;

    client.leave(projectId);

    const users = this.projectUsers.get(projectId);
    if (users) {
      users.delete(client.id);
    }

    client.to(projectId).emit('user:left', {
      userId: client.id,
    });

    this.logger.log(`User left project ${projectId}`);
  }

  @SubscribeMessage('cursor:move')
  handleCursorMove(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { projectId: string; position: CursorPosition }
  ) {
    const { projectId, position } = data;

    client.to(projectId).emit('cursor:update', {
      userId: client.id,
      position,
    });
  }

  @SubscribeMessage('file:update')
  handleFileUpdate(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: {
      projectId: string;
      filePath: string;
      content: string;
      cursorPosition: number;
    }
  ) {
    const { projectId, filePath, content, cursorPosition } = data;

    client.to(projectId).emit('file:changed', {
      userId: client.id,
      filePath,
      content,
      cursorPosition,
    });

    this.logger.log(`File updated: ${filePath} in project ${projectId}`);
  }

  @SubscribeMessage('file:select')
  handleFileSelect(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { projectId: string; filePath: string }
  ) {
    const { projectId, filePath } = data;

    client.to(projectId).emit('file:selected', {
      userId: client.id,
      filePath,
    });
  }

  @SubscribeMessage('chat:message')
  handleChatMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { projectId: string; message: string }
  ) {
    const { projectId, message } = data;

    const users = this.projectUsers.get(projectId);
    const user = users?.get(client.id);

    this.server.to(projectId).emit('chat:message', {
      userId: client.id,
      user,
      message,
      timestamp: new Date(),
    });
  }
}
