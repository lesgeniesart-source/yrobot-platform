clc; clear; close all;
tau = 0.001;
G0 = ureal('G0', 1550, 'Range',[600, 4000]);
s = tf('s');
G = G0/(s^2*(tau*s + 1));
bode(G);
grid on;

wcg = 67;
Mphi = 50;
[gGwcg, phaseG] = bode(G.NominalValue, wcg);
wi = wcg/5;
wf = 5*wcg;
% K0 = 1/(magG*Mi*Ma*Mf);
phi_i = atan2d(wcg,wi) - 90;
phi_f = -atan2d(wcg,wf);
phi_D = Mphi - 180 - phaseG - phi_i - phi_f;
a = (1+sind(phi_D))/(1-sind(phi_D));
w1 = wcg/sqrt(a);
w2 = wcg*sqrt(a);
% phi_D = 50;
% a = (1+sind(phi_D))/(1-sind(phi_D));
K0 = (1/gGwcg)*(wcg/sqrt(wcg^2 + wi^2))*(1/sqrt(a))*sqrt((wcg/wf)^2 + 1);
PID_F = K0*( (s/wi + 1)/(s/wi)) * ((s/w1 + 1)/(s/w2 + 1)) * (1/(s/wf + 1));
G_BO = PID_F*G.NominalValue;
G_BF = feedback(G_BO, 1);
figure(1)
margin(G_BO);
grid on;
figure(3)
margin(G_BF);
grid on;
%%
T = feedback(PID_F*G.NominalValue, 1);
S = 1-T;
KS = PID_F*S;
figure(4);
bodemag(KS);
% margin(KS);
grid on;
title('Diagramme de gain de KS(s)');
% ninf = hinfnorm(KS);
% %% Q6
% w = logspace(-2,6,3000);
% [mag,phase] = bode(KS,w);
% % mag = squeeze(mag);
% Gain_dB = 20*log10(mag);
% [Gain_max, indice] = max(Gain_dB);
% disp(Gain_max);
% disp(w(indice));
%% Q7
figure(5)
nichols(PID_F*G);
grid on;
T = feedback(PID_F*G, 1);
figure(6)
step(T);
grid on;
%% 1.2 Design of a first-generation CRONE controller