import { Routes } from '@angular/router';
import { Logging } from './logging/logging';
import { MainPage } from './main-page/main-page';
import { MessageList } from './message-list/message-list';
import { ChatBox } from './chat-box/chat-box';

export const routes: Routes = [
    {
        path: 'main-page',
        component: MainPage,
        title: 'Main Page',
        children: [
            { path: 'message-list', component: MessageList },
            { path: '', redirectTo: 'message-list', pathMatch: 'full' }
        ]
    },
    { path: 'logging', component: Logging, title: 'Logging' },
    { path: 'chat-box', component: ChatBox, title: 'Chat Box' },
    {
        path: '', redirectTo: 'main-page', pathMatch: 'full', title: 'Main Page'
    }
];
