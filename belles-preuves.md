# Quelques belles preuves

Sélection rédigée avec GitHub Copilot à partir des articles indiqués. Les preuves et références doivent être vérifiées.

### Preuve 1 — Minoration de $\sigma^2$ par les probabilités de maintien (Théorème 2.5, p. 8)

**Disponible à partir du :** 2026-11-28

**Source** : A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (fichier `04_Brown_Rosenthal_Zhou.pdf`).

**Notations communes.** $P$ est un noyau de Markov ergodique sur un espace polonais, de loi stationnaire $\pi$. $(X_n)$ est la chaîne stationnaire. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$ et $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Énoncé.** Soit $P$ ergodique, $(X_n)$ stationnaire, $h\in L^1(\pi)$, et $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$ avec $\sigma^2<\infty$. Alors $h=0$ $\pi$-p.p. sur $\{r=1\}$ et
$$\int_{\{r<1\}}h(x)^2\,\frac{r(x)}{1-r(x)}\,\pi(dx)\le\sigma^2 .$$
Aucune réversibilité ni hypothèse $h\in L^2(\pi)$ n'est requise.

**Résultat admis dans les preuves 1 et 2 (Théorème 2.1 de l'article, p. 4–5).** Soit $h\in L^1(\pi)$ avec $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$, $\sigma^2<\infty$. Alors $\pi(h)=0$ et il existe $u$ mesurable, finie, avec $P|u|<\infty$ $\pi$-p.p., telle que $d(x,y)=u(y)-Pu(x)\in L^2(\Gamma)$ et :
$$\|d\|_{L^2(\Gamma)}^2=\sigma^2,\qquad E[d(X_0,X_1)\mid X_0]=0,\qquad h(x)=d(x,y)+u(x)-u(y)\ \ \Gamma\text{-p.p.}$$
Je ne redémontre pas ce théorème : sa preuve passe par le Lemme 2.2 (opérateur de Neveu), lui-même renvoyé à l'annexe.

**Preuve.** Prenons $u,d$ comme dans le résultat admis.

1. *Évaluation sur la diagonale.* L'ensemble $\{(x,x)\}$ a pour $\Gamma$-masse $\int r\,d\pi$. Pour $\pi$-presque tout $x$ tel que $r(x)>0$, la relation $h=d+u(x)-u(y)$ est donc vraie en $y=x$. Elle donne $h(x)=d(x,x)$, car $u(x)$ est fini.

2. *Moyenne conditionnelle nulle.* Comme $d\in L^2(\Gamma)$, pour $\pi$-presque tout $x$, $d(x,\cdot)\in L^2(P(x,\cdot))$, donc est intégrable. La condition $\int d(x,y)P(x,dy)=0$ s'écrit $r(x)d(x,x)+\int_{\mathcal X\setminus\{x\}}d(x,y)P(x,dy)=0$. D'où
$$\int_{\mathcal X\setminus\{x\}}d(x,y)\,P(x,dy)=-r(x)h(x).\tag{16}$$

3. *Cas $r(x)=1$.* Alors $P(x,\mathcal X\setminus\{x\})=0$, donc le membre de gauche de (16) est nul. Il vient $h(x)=0$.

4. *Cas $r(x)<1$.* La mesure $P(x,\cdot)$ donne la masse $1-r(x)$ à $\mathcal X\setminus\{x\}$. Par Cauchy–Schwarz sur cet ensemble,
$$r^2h^2=\Big(\int_{\mathcal X\setminus\{x\}}d\,dP\Big)^2\le(1-r)\int_{\mathcal X\setminus\{x\}}d^2\,dP .$$
Donc
$$\int d(x,y)^2P(x,dy)=r\,h^2+\int_{\mathcal X\setminus\{x\}}d^2\,dP\ \ge\ r h^2+\frac{r^2h^2}{1-r}=\frac{r\,h^2}{1-r}.$$
Cette borne est triviale si $r(x)=0$.

5. *Conclusion.* On intègre en $x$ contre $\pi$ sur $\{r<1\}$. Le membre de gauche est au plus $\|d\|^2_{L^2(\Gamma)}=\sigma^2$. $\square$

**Points délicats.** L'égalité $h(x)=d(x,x)$ n'est légitime que parce que la diagonale porte une masse $\Gamma$ strictement positive là où $r>0$. Une identité vraie $\Gamma$-p.p. peut en effet être évaluée sur un ensemble de masse positive. Le cas $r=1$ est un cas particulier (conclusion $h=0$). Le cas $r<1$ donne l'inégalité générale.

**Pourquoi c'est une belle preuve.** Une seule observation (les atomes de $P(x,\cdot)$ en $x$) transforme la décomposition martingale en une minoration explicite de la variance asymptotique. Le calcul est élémentaire : une identité sur la diagonale, puis Cauchy–Schwarz. La borne est la même que dans le cas réversible $L^2$, obtenue ici sans ces hypothèses.

### Preuve 2 — Variance des sommes paires sous réversibilité (Théorème 2.6, p. 8–9)

**Disponible à partir du :** 2026-11-28

**Source** : A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (fichier `04_Brown_Rosenthal_Zhou.pdf`).

**Notations communes.** $P$ est un noyau ergodique sur un espace polonais, de loi stationnaire $\pi$. $(X_n)$ est la chaîne stationnaire. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$ et $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Énoncé.** Soit $P$ réversible et ergodique, $h\in L^1(\pi)$, avec $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$ et $\sigma^2<\infty$. Alors
$$\sup_{n\ge1}\frac{\operatorname{Var}_\pi(S_{2n})}{2n}\le2\sigma^2,\qquad\lim_{n\to\infty}\frac{\operatorname{Var}_\pi(S_{2n})}{2n}=\sigma^2 .$$
On ne suppose pas $h\in L^2(\pi)$.

**Résultat admis dans les preuves 1 et 2 (Théorème 2.1 de l'article, p. 4–5).** Soit $h\in L^1(\pi)$ avec $S_n/\sqrt n\Rightarrow N(0,\sigma^2)$, $\sigma^2<\infty$. Alors $\pi(h)=0$ et il existe $u$ mesurable, finie, avec $P|u|<\infty$ $\pi$-p.p., telle que $d(x,y)=u(y)-Pu(x)\in L^2(\Gamma)$ et :
$$\|d\|_{L^2(\Gamma)}^2=\sigma^2,\qquad E[d(X_0,X_1)\mid X_0]=0,\qquad h(x)=d(x,y)+u(x)-u(y)\ \ \Gamma\text{-p.p.}$$
Je ne redémontre pas ce théorème : sa preuve passe par le Lemme 2.2 (opérateur de Neveu), lui-même renvoyé à l'annexe.

**Résultats admis pour cette preuve.** On peut utiliser le TCL de martingale (Lemme A.1 de l'article) : si $(D_k)$ est une suite stationnaire et ergodique de différences de martingale de carré intégrable pour sa filtration naturelle, alors
$$\frac1{\sqrt n}\sum_{k=1}^n D_k\Rightarrow N(0,E[D_1^2]).$$
On peut aussi utiliser le critère d'intégrabilité uniforme cité dans l'article : si $Y_n\ge0$, $Y_n\Rightarrow Y$ et $E[Y_n]\to E[Y]<\infty$, alors $(Y_n)$ est uniformément intégrable.

**Preuve.** Prenons $u,d$ comme dans le résultat admis.


1. *Symétrisation.* La réversibilité signifie que $\Gamma$ est symétrique. La relation $h(x)=d(x,y)+u(x)-u(y)$ est donc aussi vraie $\Gamma$-p.p. avec $x,y$ échangés : $h(y)=d(y,x)+u(y)-u(x)$. En additionnant, les termes en $u$ s'annulent :
$$h(x)+h(y)=d(x,y)+d(y,x)\quad\Gamma\text{-p.p.}$$
C'est le cœur de l'argument : la partie non $L^2$ de $h$ se compense entre observations voisines.

2. *Décomposition.* En regroupant les termes par paires,
$$S_{2n}=\sum_{k<n}[h(X_{2k})+h(X_{2k+1})]=\sqrt n\,(J_n+J_n^*),$$
avec
$$J_n=\tfrac1{\sqrt n}\sum_{k<n}d(X_{2k},X_{2k+1}),\qquad J_n^*=\tfrac1{\sqrt n}\sum_{k<n}d(X_{2k+1},X_{2k}).$$

3. *Comportement de $J_n$.* La suite $\xi_k=d(X_{2k},X_{2k+1})$ est stationnaire. Elle est ergodique, car la chaîne $(X_{2k})$ de noyau $P^2$ reste ergodique (le noyau $P$ est apériodique). C'est une différence de martingale pour la filtration $(\mathcal F_{2k+1})$, puisque $E[\xi_k\mid X_{2k}]=0$. Le TCL pour martingales (Lemme A.1 de l'article, Billingsley Thm 18.3) donne $J_n\Rightarrow N(0,\sigma^2)$. L'orthogonalité des accroissements donne $E[J_n^2]=\|d\|^2_{L^2(\Gamma)}=\sigma^2$.

4. *Uniforme intégrabilité.* On a $J_n^2\Rightarrow\sigma^2Z^2$ et $E[J_n^2]=\sigma^2=E[\sigma^2Z^2]$ (où $Z\sim N(0,1)$). Par Billingsley (Thm 3.6, cité par l'article), $(J_n^2)$ est uniformément intégrable.

5. *Le terme $J_n^*$.* Par réversibilité, $(X_0,\dots,X_{2n-1})$ a même loi que $(X_{2n-1},\dots,X_0)$. Cette inversion envoie $d(X_{2k},X_{2k+1})$ sur $d(X_{2m+1},X_{2m})$ avec $m=n-1-k$, donc $J_n^*$ a la même loi que $J_n$. Ainsi $E[(J_n^*)^2]=\sigma^2$ et $((J_n^*)^2)$ est uniformément intégrable.

6. *Borne.* Comme $\pi(h)=0$, $\operatorname{Var}(S_{2n})=E[S_{2n}^2]$. Avec $(a+b)^2\le2a^2+2b^2$ :
$$E[S_{2n}^2]\le2n\,(E[J_n^2]+E[(J_n^*)^2])=4n\sigma^2 .$$
D'où $\operatorname{Var}(S_{2n})/(2n)\le2\sigma^2$.

7. *Limite.* On a $S_{2n}^2/(2n)\le J_n^2+(J_n^*)^2$, qui est uniformément intégrable. Donc $S_{2n}^2/(2n)$ est uniformément intégrable. Par hypothèse, $S_{2n}/\sqrt{2n}\Rightarrow N(0,\sigma^2)$. Une suite uniformément intégrable qui converge en loi voit ses moments converger, donc $\operatorname{Var}(S_{2n})/(2n)\to\sigma^2$. $\square$

**Points délicats.** La finitude de $\operatorname{Var}(S_{2n})$ est elle-même une conclusion, car $h\notin L^2$ est permis. La réversibilité est utilisée deux fois : pour symétriser, et pour comparer $J_n^*$ à $J_n$.

**Pourquoi c'est une belle preuve.** On ne contrôle jamais $h$ individuellement. L'identité $h(x)+h(y)=d(x,y)+d(y,x)$ montre que seule la somme de deux termes consécutifs est de carré intégrable. La symétrie forward–backward (réversibilité) apparaît ainsi comme un outil de calcul. Le passage « convergence en loi + convergence des seconds moments $\Rightarrow$ uniforme intégrabilité » est élégant.

### Preuve 3 — Décomposition d'une fonction positive en sommes de carrés de polynômes trigonométriques (Lemme 4.2, énoncé p. 15, preuve annexe B.2 p. 21–22)

**Disponible à partir du :** 2026-11-28

**Source** : A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (fichier `04_Brown_Rosenthal_Zhou.pdf`).

**Énoncé.** Soit $f$ continue, paire, $2\pi$-périodique et strictement positive. Il existe des vecteurs réels finis $a^{(q)}=(a_{q,0},\dots,a_{q,\ell_q-1})$, $q\ge1$, tels que
$$f(\theta)=\sum_{q\ge1}\Big|\sum_{j<\ell_q}a_{q,j}e^{ij\theta}\Big|^2,\qquad\hat f(k)=\sum_{q\ge1}\sum_{j=0}^{\ell_q-1-k}a_{q,j}a_{q,j+k}\quad(k\ge0),$$
avec $\hat v(k)=\frac1{2\pi}\int_{-\pi}^{\pi}v(\theta)e^{-ik\theta}d\theta$. Le résultat admis ici est le théorème de Fejér (Lemme B.1) : si $v$ est continue, $M_Nv\to v$ uniformément, où $M_Nv=\sum_{|k|\le N}(1-\frac{|k|}{N+1})\hat v(k)e^{ik\cdot}$.

**Preuve.**

1. *Étape gloutonne.* On pose $r_0=f$ et on construit par récurrence des $r_m$ continues, paires, strictement positives. Supposons $r_{m-1}$ ainsi. Soit $s=\sqrt{r_{m-1}/2}$, continue, paire, de minimum $\mu>0$. Comme $s$ est paire et réelle, ses coefficients de Fourier sont réels et symétriques. Par Fejér, on choisit $n_m$ tel que $T_m:=M_{n_m}s$ vérifie $\|T_m-s\|_\infty<0{,}2\,\mu$. Cette tolérance est mon choix. Dans le texte extrait, la constante de la ligne correspondante est illisible, et ce choix suffit pour la suite. Alors $T_m$ est un polynôme trigonométrique pair à coefficients réels, et $0{,}8<T_m/s<1{,}2$, donc
$$T_m^2/r_{m-1}=(T_m/s)^2/2\in(0{,}32;0{,}72)\subset[\tfrac14,\tfrac34].$$

2. *Résidu.* Posons $r_m=r_{m-1}-T_m^2$. On a $\frac14r_{m-1}\le r_m\le\frac34r_{m-1}$. Ainsi $r_m$ est encore continue, paire, strictement positive, et $\|r_m\|_\infty\le(3/4)^m\|f\|_\infty$.

3. *Série uniformément convergente.* On a $f-\sum_{k\le m}T_k^2=r_m\to0$ uniformément. Donc $f=\sum_{m\ge1}T_m^2$ uniformément, avec $T_m(\theta)=\sum_{k=-d_m}^{d_m}c_{m,k}e^{ik\theta}$ et $c_{m,k}\in\mathbb R$.

4. *Passage aux polynômes ordinaires.* Posons $\Phi_m(z)=\sum_{k=-d_m}^{d_m}c_{m,k}z^{k+d_m}=\sum_{j<\ell_m}a_{m,j}z^j$, avec $\ell_m=2d_m+1$ et $a_{m,j}=c_{m,j-d_m}$. Alors $\Phi_m(e^{i\theta})=e^{id_m\theta}T_m(\theta)$, d'où $|\Phi_m(e^{i\theta})|^2=T_m(\theta)^2$ et la première formule.

5. *Coefficients de Fourier.* On développe $|\Phi_m|^2=\sum_{j,j'}a_ja_{j'}e^{i(j-j')\theta}$. Le coefficient de $e^{ik\theta}$, $k\ge0$, est $\sum_{j'}a_{j'+k}a_{j'}$ (somme finie). La convergence uniforme permet d'intégrer terme à terme, ce qui donne la seconde formule. Enfin, $\hat f(0)<\infty$ car $f$ est continue. $\square$

**Points délicats.** La positivité *stricte* est indispensable pour que $\min s>0$ et que le résidu reste strictement positif. La parité garantit des coefficients réels, qui seront les poids de la fonction $h$ du Théorème 4.1.

**Pourquoi c'est une belle preuve.** C'est une approximation gloutonne : à chaque pas, on retire environ la moitié du résidu, avec un contrôle uniforme et une décroissance géométrique. Le noyau de Fejér, positif, fournit à la fois la régularité et le contrôle sur $T_m$. Le résultat transforme un fait d'analyse de Fourier (« une fonction positive est une somme de $|\text{polynôme}|^2$ ») en un dictionnaire entre coefficients de Fourier et autocovariances d'excursions finies.

### Preuve 4 — Une chaîne réversible qui satisfait la condition de Roberts mais où $B$ est indéfini (Théorème 3.6, p. 13–14)

**Disponible à partir du :** 2026-11-28

**Source** : A. Brown, J. S. Rosenthal, Q. Zhou, *Markov Chain CLTs: Resolving Open Problems*, arXiv (fichier `04_Brown_Rosenthal_Zhou.pdf`).

**Notations communes.** $P$ est un noyau ergodique sur un espace polonais, de loi stationnaire $\pi$. $(X_n)$ est la chaîne stationnaire. $\Gamma(dx,dy)=\pi(dx)P(x,dy)$, $r(x)=P(x,\{x\})$, $S_n=\sum_{k<n}h(X_k)$ et $A_n=\operatorname{Var}_\pi(S_n)/n$.

**Énoncé.** Soit $w_k\in(0,\infty)$ et $r_k\in[0,1)$ pour $k\ge1$. Il existe une chaîne réversible, irréductible, apériodique, récurrente positive sur un espace dénombrable, et $h\in L^1(\pi)\setminus L^2(\pi)$ centrée, telles que :

- $E_\pi[h(X_0)^2r(X_0)^n]=\sum_kw_kr_k^n$ pour tout $n\ge1$ ;
- $A=\infty$ ;
- $B$ est indéfini.

Si $\sum_kw_kr_k<\infty$, alors $\gamma_1=-\infty$. Le cas particulier $w_k=2^{-k}$, $r_k=1-4^{-k}$ satisfait la condition de Roberts $nE_\pi[h(X_0)^2r(X_0)^n]\to\infty$.

**Preuve.**

1. *Construction.* L'espace d'états est $\{0\}\cup\{o_{k,\varepsilon},s_{k,\varepsilon}:k\ge1,\varepsilon=\pm1\}$. Les $o$ sont « oscillants » et les $s$ « collants ». On pose $a_k=2^k(1+w_k)$ et
$$\pi(o_{k,\varepsilon})=\tfrac{4^{-k}}2,\qquad\pi(s_{k,\varepsilon})=\tfrac{w_k}{2a_k^2},\qquad\pi(0)=\tfrac23-\sum_k\tfrac{w_k}{a_k^2}.$$
Les transitions sont $P(o_{k,\varepsilon},o_{k,-\varepsilon})=P(o_{k,\varepsilon},0)=\frac12$, $P(s_{k,\varepsilon},s_{k,\varepsilon})=r_k$ et $P(s_{k,\varepsilon},0)=1-r_k$. Depuis $0$, on pose $P(0,x)=\pi(x)P(x,0)/\pi(0)$ pour $x\ne0$ et $P(0,0)=1-\sum_{x\ne0}P(0,x)$.

2. *Mesure de probabilité.* On a $\sum_k4^{-k}=\frac13$, donc $\pi(0)+\sum_k4^{-k}+\sum_kw_k/a_k^2=\frac23+\frac13=1$. Comme $w/(1+w)^2\le\frac14$, on a $w_k/a_k^2\le4^{-k}/4$, donc $\sum_kw_k/a_k^2\le\frac1{12}$ et $\pi(0)\ge\frac7{12}>\frac12$.

3. *Bonne définition, réversibilité, propriétés de la chaîne.* On a $\sum_{x\ne0}\pi(x)P(x,0)\le1-\pi(0)<\pi(0)$, donc $P(0,0)>0$. L'équilibre détaillé vaut par construction entre $0$ et les autres états. Entre $o_{k,\varepsilon}$ et $o_{k,-\varepsilon}$, les masses et les probabilités sont égales dans les deux sens. Il n'y a pas d'autre transition, sauf des boucles. La chaîne est donc $\pi$-réversible, $\pi$ est stationnaire, et la chaîne est irréductible (tout état atteint $0$ et $0$ atteint tout état), récurrente positive, et apériodique car $P(0,0)>0$.

4. *La fonction $h$.* On pose $h(0)=0$, $h(o_{k,\varepsilon})=\varepsilon2^k$ et $h(s_{k,\varepsilon})=\varepsilon a_k$. La symétrie en $\varepsilon$ donne $\pi(h)=0$. De plus
$$\pi(|h|)=\sum_k2^{-k}+\sum_k\frac{w_k}{a_k}\le2,\qquad\pi(h^2)=\sum_k(1+w_k)=\infty .$$
Donc $h\in L^1\setminus L^2$.

5. *Formule (21).* On a $h(x)^2r(x)^n>0$ seulement sur les états collants : $r(o)=0$ et $h(0)=0$. Alors
$$E_\pi[h^2r^n]=\sum_{k,\varepsilon}\frac{w_k}{2a_k^2}a_k^2r_k^n=\sum_kw_kr_k^n.$$

6. *$A=\infty$.* Pour $n\ge2$, considérons les trajectoires $(o_{k,\varepsilon},0,\dots,0)$, de probabilité $\pi(o_{k,\varepsilon})\cdot\frac12\cdot P(0,0)^{n-2}$. Sur elles $S_n=h(o_{k,\varepsilon})$. Donc
$$E[S_n^2]\ge\tfrac12P(0,0)^{n-2}\sum_{k,\varepsilon}\pi(o_{k,\varepsilon})h(o_{k,\varepsilon})^2=\tfrac12P(0,0)^{n-2}\sum_k1=\infty .$$
Ainsi $A_n=\infty$ pour tout $n\ge2$, donc $A=\infty$.

7. *$B$ indéfini.* Posons $Y=h(X_0)h(X_1)$. Il faut deux états non-hub. Les transitions non nulles sont les bascules $o_{k,\varepsilon}\to o_{k,-\varepsilon}$, avec $Y=-4^k$, et les maintiens $s\to s$, avec $Y=a_k^2$. Ainsi
$$E[Y^-]=\sum_{k,\varepsilon}\frac{4^{-k}}2\cdot\frac12\cdot4^k=\sum_k\frac12=\infty,\qquad E[Y^+]=\sum_k w_kr_k .$$
Si $\sum_kw_kr_k<\infty$, alors $\gamma_1=-\infty$ et $\gamma_0=\infty$, donc $B_m$ contient la forme $\infty-\infty$ et $B$ est indéfini. Si $\sum_kw_kr_k=\infty$, alors $\gamma_1$ lui-même est indéfini.

8. *Condition de Roberts pour $w_k=2^{-k}$, $r_k=1-4^{-k}$.* Ici $\sum_kw_kr_k<\infty$. Posons $K_n=\lceil\log_4(2n)\rceil$. Pour $k\ge K_n$, $n4^{-k}\le\frac12$ et l'inégalité de Bernoulli donne $(1-4^{-k})^n\ge1-n4^{-k}\ge\frac12$. Donc
$$E_\pi[h^2r^n]=\sum_k2^{-k}(1-4^{-k})^n\ge\tfrac12\sum_{k\ge K_n}2^{-k}=2^{-K_n}>\frac1{2\sqrt{2n}},$$
car $K_n<\log_4(2n)+1$. D'où $nE_\pi[h^2r^n]\ge\sqrt n/(2\sqrt2)\to\infty$. De plus, $E_\pi[h^2r^n]\le\sum_kw_k<\infty$ pour tout $n$. $\square$

**Points délicats.** Les deux familles d'états ont des rôles séparés. Les oscillants fournissent le moment d'ordre 2 infini et le produit négatif d'ordre 1. Les collants satisfont la condition de Roberts tout en ayant un second moment fini. Les paramètres sont choisis pour qu'ils n'interfèrent pas. Le cas général (poids arbitraires) est distingué du cas particulier explicite, où l'on vérifie réellement la condition de Roberts.

**Pourquoi c'est une belle preuve.** C'est un contre-exemple modulaire : chaque phénomène (variance infinie, $\infty-\infty$ dans $B$, divergence de Roberts) est isolé dans une famille d'états. On vérifie tout par des calculs explicites. La structure en étoile autour d'un hub rend la réversibilité automatique, et l'on contrôle simultanément $A$, $B$ et la condition de Roberts avec des estimations élémentaires.

**Remarque sur le choix.** Je n'ai pas retenu les preuves du Théorème 2.1 et du Théorème 4.1 (équivalence TCL–équation de Poisson, et réalisation d'une fonction de Fourier comme autocovariances). Elles dépendent de résultats admis plus lourds (Neveu) ou de calculs trop longs pour une reconstruction complète ici.

### Preuve 5 — La magie du point le plus difficile pour Metropolis indépendant

**Disponible à partir du :** 2026-11-30

**Source.** Brown et Jones [3], proposition 1. Nous traitons ici le cas où le rapport des densités est fini et où son maximum est atteint.

- [3] Austin Brown et Galin L. Jones, *Exact Convergence Analysis for Metropolis-Hastings Independence Samplers in Wasserstein Distances*, section 2, théorème 1 et proposition 1.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soient $\pi$ une densité cible et $q$ une densité de proposition strictement positives sur un espace muni d'une mesure de référence. L'algorithme de Metropolis indépendant propose $Y\sim q$ et accepte le passage de $x$ à $Y$ avec probabilité
$$
\alpha(x,y)=\min\left(1,\frac{\pi(y)q(x)}{\pi(x)q(y)}\right).
$$
Supposons que $w=\pi/q$ atteigne son maximum fini $M$ en $x_\star$. Pour tout $n\ge0$,
$$
P^n(x_\star,\cdot)=\bigl(1-(1-M^{-1})^n\bigr)\pi+(1-M^{-1})^n\delta_{x_\star}.
$$
Autrement dit, partant de $x_\star$, la loi au temps $n$ est exactement un mélange entre la cible et la masse initiale.
**Preuve.**

#### Preuve
**Première étape : calculer le noyau en $x_\star$.** Puisque $w(y)\le M=w(x_\star)$, la probabilité d'acceptation est $\alpha(x_\star,y)=w(y)/M$. La partie acceptée du noyau est donc
$$
q(y)\alpha(x_\star,y)\,dy=\frac{q(y)w(y)}{M}\,dy=\frac1M\pi(y)\,dy.
$$
Sa masse totale est $1/M$; la probabilité de rejet vaut donc $1-1/M$. Ainsi,
$$
P(x_\star,\cdot)=M^{-1}\pi+(1-M^{-1})\delta_{x_\star}.
$$
Comme $\int q\,w=1$, on a $M\ge1$ : les coefficients sont bien ceux d'un mélange de probabilités.
**Deuxième étape : utiliser l'invariance de $\pi$.** Pour tout $x,y$,
$$
\pi(x)q(y)\alpha(x,y)
=\min\{\pi(x)q(y),\pi(y)q(x)\},
$$
une expression symétrique en $x,y$. Le noyau vérifie donc l'équilibre détaillé avec $\pi$, y compris sur la diagonale correspondant au rejet; en particulier $\pi P=\pi$.
**Troisième étape : itérer sans recalculer les transitions.** Écrivons $a=1-1/M$. Si $P^n(x_\star,\cdot)=(1-a^n)\pi+a^n\delta_{x_\star}$, alors, en appliquant $P$,
$$
P^{n+1}(x_\star,\cdot)=(1-a^n)\pi+a^n[(1-a)\pi+a\delta_{x_\star}]
=(1-a^{n+1})\pi+a^{n+1}\delta_{x_\star}.
$$
La formule est vraie pour $n=0$, donc pour tout $n$ par récurrence. Son intérêt est que le comportement de la chaîne se lit exactement sur une seule constante $a$ : tant qu'elle n'a pas quitté le point extrême, elle y reste; après une transition acceptée depuis ce point, sa loi est déjà $\pi$.
#### Conséquence en distance de Wasserstein
Soit $\rho$ une distance mesurable telle que $D=\int\rho(x_\star,y)\pi(dy)<\infty$. Si $a=1-M^{-1}$, alors
$$
W_\rho(P^n(x_\star,\cdot),\pi)=a^nD.
$$
Pour la majoration, construisons un couplage ainsi : avec probabilité $1-a^n$, on prend deux copies égales de loi $\pi$; avec probabilité $a^n$, on prend $x_\star$ et une variable de loi $\pi$. Son coût moyen vaut $a^nD$. Pour la minoration, la fonction $y\mapsto\rho(x_\star,y)$ est 1-lipschitz. Pour tout couplage $(U,V)$ des deux lois, on a $\mathbb E[\rho(U,V)]\ge|\mathbb E[\rho(x_\star,U)]-\mathbb E[\rho(x_\star,V)]|=a^nD$. Les deux bornes coïncident. On n'a pas eu besoin de supposer l'existence d'un couplage optimal.

### Preuve 6 — Perturber une mesure sans perdre son écart spectral

**Disponible à partir du :** 2026-11-30

**Source.** Kim et Rao [5], théorème 1. Nous donnons la comparaison complète des écarts spectraux droits pour une perturbation bornée.

- [5] Minhyeok Kim et Vinayak Rao, *Spectral Gap Inheritance for Metropolis–Hastings with Reversible Proposals*, théorème 1.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $q$ une probabilité et $K$ un noyau réversible pour $q$. Soit $h$ une fonction mesurable bornée et posons $d\pi=Z^{-1}e^h\,dq$, où $Z=q(e^h)$. Le noyau $P$ propose selon $K$ et accepte avec probabilité $\alpha(x,y)=1\wedge e^{h(y)-h(x)}$. Alors
$$
e^{-\operatorname{osc}(h)}\operatorname{Gap}_{R}(K)
\le \operatorname{Gap}_{R}(P)
\le e^{\operatorname{osc}(h)}\operatorname{Gap}_{R}(K),
$$
où $\operatorname{osc}(h)=\sup h-\inf h$, et où l'écart spectral droit est l'infimum de $\mathcal E_Q(f,f)/\operatorname{Var}_\nu(f)$ sur les fonctions non constantes. Pour un noyau $Q$ invariant pour $\nu$,
$$
\mathcal E_Q(f,f)=\frac12\int\nu(dx)Q(x,dy)(f(y)-f(x))^2.
$$
**Preuve.**

#### Preuve
Posons $m=\inf h$ et $M=\sup h$. Notons que $e^m/Z\le d\pi/dq\le e^M/Z$, ce qui rend les espaces $L^2(q)$ et $L^2(\pi)$ identiques en tant qu'ensembles.
La mesure de flux acceptés s'écrit
$$
\pi(dx)K(x,dy)\alpha(x,y)
=\frac1Z\,q(dx)K(x,dy)\min(e^{h(x)},e^{h(y)}).
$$
En effet, $e^{h(x)}(1\wedge e^{h(y)-h(x)})=\min(e^{h(x)},e^{h(y)})$. La réversibilité de $K$ rend cette mesure symétrique. La partie rejetée reste sur la diagonale et ne contribue donc pas à la forme de Dirichlet. Par conséquent,
$$
\frac{e^m}{Z}\mathcal E_K(f,f)
\le\mathcal E_P(f,f)
\le\frac{e^M}{Z}\mathcal E_K(f,f).
$$
Pour comparer les variances, utilisons la formule $\operatorname{Var}_\nu(f)=\inf_{c\in\mathbb R}\int(f-c)^2\,d\nu$. La comparaison des densités donne, pour chaque constante $c$, une comparaison des deux intégrales; en prenant leur infimum,
$$
\frac{e^m}{Z}\operatorname{Var}_q(f)
\le\operatorname{Var}_\pi(f)
\le\frac{e^M}{Z}\operatorname{Var}_q(f).
$$
La borne inférieure sur $\mathcal E_P$ et la borne supérieure sur $\operatorname{Var}_\pi$ entraînent
$$
\frac{\mathcal E_P(f,f)}{\operatorname{Var}_\pi(f)}
\ge e^{m-M}\frac{\mathcal E_K(f,f)}{\operatorname{Var}_q(f)}.
$$
Pour la borne supérieure, on utilise les deux autres inégalités. En prenant l'infimum sur les mêmes fonctions non constantes, on obtient les deux côtés de l'énoncé.
#### Ce qu'il faut retenir
La normalisation $Z$, a priori inconnue, disparaît du quotient entre énergie et variance. La preuve repose sur deux changements de mesure simultanés : les flux sont comparés par le minimum des deux poids, et les variances par leur formule variationnelle. Attention : il s'agit de l'écart **droit**, pas automatiquement de l'écart absolu, qui contrôle aussi les valeurs spectrales proches de $-1$.

### Preuve 7 — D'une inégalité de Poincaré faible à une vitesse polynomiale

**Disponible à partir du :** 2026-11-30

**Source.** Gao, Roberts et Wang [9], section 2. Cette preuve traite explicitement un cas polynomial de l'inégalité faible; elle illustre le mécanisme de leur théorème 2.1 sans en reprendre toute la généralité.

- [9] Mengxi Gao, Gareth O. Roberts et Andi Q. Wang, *Weak Poincaré Inequalities for Two-Component Deterministic-Scan Metropolis-within-Gibbs Samplers*, section 2 et théorèmes 2.1 et 2.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $T$ un noyau de Markov invariant pour $\pi$, et $T^*$ son adjoint dans $L^2(\pi)$. Supposons qu'il existe $C,\alpha>0$ tels que, pour toute fonction réelle $g$ centrée et bornée et tout $s>0$,
$$
\|g\|_2^2\le s\bigl(\|g\|_2^2-\|Tg\|_2^2\bigr)
+Cs^{-\alpha}\operatorname{osc}(g)^2.
$$
Alors, pour toute $f$ centrée et bornée, $\|T^nf\|_2^2=O(n^{-\alpha})$. Le résultat vaut sans supposer $T$ réversible : le terme d'énergie est celui de $T^*T$.
**Preuve.**

#### Preuve
Posons $B=\operatorname{osc}(f)$. Si $B=0$, la fonction centrée est nulle et il n'y a rien à démontrer. Sinon, soit $v_n=\|T^nf\|_2^2$. Le noyau préserve les constantes et les moyennes, donc $\pi(T^nf)=0$; il est aussi une moyenne, donc $\operatorname{osc}(T^nf)\le B$. En appliquant l'hypothèse à $g=T^nf$,
$$
v_n\le s(v_n-v_{n+1})+Cs^{-\alpha}B^2.
$$
Le terme $v_n-v_{n+1}$ est positif par contraction de Markov dans $L^2(\pi)$. Il mesure exactement la perte d'énergie en une étape. Si $v_n=0$, toutes les valeurs suivantes sont nulles. Sinon, choisissons
$$
s_n=\left(\frac{2CB^2}{v_n}\right)^{1/\alpha},
$$
de sorte que $Cs_n^{-\alpha}B^2=v_n/2$. L'inégalité précédente devient
$$
v_n-v_{n+1}\ge A v_n^{1+1/\alpha},
\qquad A=\frac1{2(2CB^2)^{1/\alpha}}.
$$
Si $v_{n+1}=0$, la conclusion suit. Sinon, avec $q=1/\alpha$, la convexité de $x\mapsto x^{-q}$ donne
$$
v_{n+1}^{-q}-v_n^{-q}
\ge qv_n^{-q-1}(v_n-v_{n+1})\ge qA.
$$
En sommant de $0$ à $n-1$, puis en inversant,
$$
v_n\le\bigl(v_0^{-1/\alpha}+An/\alpha\bigr)^{-\alpha}.
$$
C'est la vitesse annoncée. L'idée est de choisir le paramètre libre $s$ à chaque étape en fonction de l'énergie courante : la perte $v_n-v_{n+1}$ devient alors une puissance de $v_n$.
#### Comparaison avec Poincaré classique
Si l'on dispose directement de $v_n\le C_0(v_n-v_{n+1})$, le même calcul donne $v_{n+1}\le(1-C_0^{-1})v_n$ et une vitesse géométrique. L'inégalité faible autorise au contraire un reste en oscillation : la vitesse issue de l'optimisation est alors sous-géométrique. La propriété de Markov, via $\operatorname{osc}(T^nf)\le B$, empêche ce reste de croître au fil du temps.

### Preuve 8 — Convergence forte sans convergence uniforme des opérateurs

**Disponible à partir du :** 2026-11-30

**Source.** Mak et Hobert [8], proposition 3.1. Nous isolons la partie analytique de la preuve : la convergence en variation totale presque partout est supposée ici; l'article la déduit de ses hypothèses d'ergodicité.

- [8] Xavier Mak et James P. Hobert, *On the Existence of a Spectral Gap for Ergodic Markov Chains*, proposition 3.1.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $P$ un noyau de Markov de probabilité invariante $\pi$. Supposons que, pour $\pi$-presque tout $x$, $P^n(x,\cdot)$ converge vers $\pi$ en variation totale. Alors, pour tout $f\in L^2(\pi)$,
$$
\|P^nf-\pi(f)\|_{L^2(\pi)}\longrightarrow0.
$$
Il s'agit de convergence forte : la fonction $f$ est fixée. Ce n'est pas une affirmation de convergence de $\|P^n-\Pi\|_{2\to2}$ vers zéro.
**Preuve.**

#### Preuve
Supposons d'abord $f$ bornée. La convergence en variation totale implique $P^nf(x)\to\pi(f)$ pour $\pi$-presque tout $x$. De plus, $|P^nf(x)-\pi(f)|\le2\|f\|_\infty$. Comme $\pi$ est une probabilité, la convergence dominée donne
$$
\int|P^nf-\pi(f)|^2\,d\pi\longrightarrow0.
$$
Passons à une fonction $f\in L^2(\pi)$ quelconque. Ses troncatures $f_M=(-M)\vee(f\wedge M)$ sont bornées et convergent vers $f$ dans $L^2(\pi)$. Par Jensen et l'invariance de $\pi$,
$$
\|P^ng\|_2^2\le\int P^n(g^2)\,d\pi=\|g\|_2^2.
$$
En particulier, avec $\Pi g=\pi(g)$, on a
$$
\|P^nf-\Pi f\|_2
\le\|P^n(f-f_M)\|_2+\|P^nf_M-\Pi f_M\|_2+\|\Pi(f_M-f)\|_2
\le2\|f-f_M\|_2+\|P^nf_M-\Pi f_M\|_2.
$$
On choisit d'abord $M$ pour rendre le premier terme arbitrairement petit, puis on fait tendre $n$ vers l'infini pour le second. Cela prouve l'énoncé.
#### Pourquoi la distinction forte/uniforme compte-t-elle ?
Considérons l'espace de Hilbert $\ell^2(\mathbb N)$ et l'opérateur $Ae_k=(1-1/k)e_k$. Pour chaque vecteur fixé $x$, la série $\sum_k(1-1/k)^{2n}|x_k|^2$ tend vers zéro par convergence dominée, donc $A^nx\to0$. Pourtant $\|A^n\|=1$ pour tout $n$, car les facteurs $(1-1/k)^n$ se rapprochent de $1$ lorsque $k\to\infty$. Cet exemple est un opérateur abstrait, pas nécessairement un noyau de Markov : il montre simplement que la convergence forte ne suffit pas à elle seule à établir un écart spectral.

### Preuve 9 — Moyennage par symétries : la contraction ne peut qu'aider

**Disponible à partir du :** 2026-11-30

**Source.** Choi et Wang [11], théorème 3.2 et corollaire 3.2. Nous donnons une preuve directe dans le cas d'un groupe fini; l'article traite un cadre plus général et plusieurs moyennages.

- [11] Michael C. H. Choi et Youjia Wang, *Group-Averaged Markov Chains: Mixing Improvement*, théorèmes 3.1 et 3.2 et corollaire 3.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $P$ un noyau de Markov invariant pour $\pi$, et $G$ un groupe fini agissant sur l'espace d'états et préservant $\pi$. Pour $g\in G$, écrivons $U_gf(x)=f(gx)$ et
$$
Qf=\frac1{|G|}\sum_{g\in G}U_gf,\qquad P_G=QPQ.
$$
Alors $Q$ est la projection orthogonale sur les fonctions invariantes par $G$, et $P_G$ est un noyau de Markov invariant pour $\pi$. Sur $L^2_0(\pi)$,
$$
\|P_G\|_{2\to2}\le\|P\|_{2\to2}.
$$
Ainsi l'écart spectral multiplicatif $1-\|P_G\|_{L^2_0\to L^2_0}$ est au moins celui de $P$.
**Preuve.**

#### Preuve
Chaque transformation $U_g$ est unitaire : l'invariance de $\pi$ donne $\|U_gf\|_2=\|f\|_2$. Comme $U_g^*=U_{g^{-1}}$, et que l'inversion permute les éléments de $G$, on a $Q^*=Q$. De plus, le produit de deux éléments uniformes de $G$ est uniforme, d'où
$$
Q^2=\frac1{|G|^2}\sum_{g,h}U_gU_h=\frac1{|G|}\sum_{k\in G}U_k=Q.
$$
Un opérateur auto-adjoint idempotent est une projection orthogonale. L'image de $Q$ est exactement l'ensemble des fonctions invariantes : pour tout $h\in G$, $U_hQ=Q$, et si $f$ est invariante, $Qf=f$. En particulier, $\|Q\|\le1$.
Chaque $U_g$ préserve positivité, constantes et $\pi$; $Q$ possède les mêmes propriétés, et leur composition avec $P$ aussi. Ainsi $QPQ$ est bien un opérateur de Markov invariant. Il préserve $L^2_0(\pi)$, sur lequel
$$
\|QPQf\|_2\le\|P Qf\|_2\le\|P\|_{L^2_0\to L^2_0}\|Qf\|_2
\le\|P\|_{L^2_0\to L^2_0}\|f\|_2.
$$
On prend le supremum sur les $f$ centrées de norme $1$. Aucune réversibilité de $P$ n'est nécessaire pour cette comparaison de normes.
#### Deux groupes emboîtés
Si $G_1\subset G_2$, toute fonction invariante par $G_2$ l'est par $G_1$. Les projections orthogonales vérifient alors $Q_2Q_1=Q_1Q_2=Q_2$. Par suite,
$$
Q_2PQ_2=Q_2(Q_1PQ_1)Q_2
\quad\Longrightarrow\quad
\|Q_2PQ_2\|_{L^2_0\to L^2_0}\le\|Q_1PQ_1\|_{L^2_0\to L^2_0}.
$$
Moyenner par un groupe plus grand peut donc améliorer, mais jamais détériorer, cet indicateur. Cela ne dit rien du coût de calcul du moyennage, ni d'une amélioration stricte dans chaque problème.
#### Exemple à deux états
Sur $\{0,1\}$ avec $\pi$ uniforme, prenons $P(0,0)=P(1,1)=p$ et $P(0,1)=P(1,0)=1-p$. L'espace centré est engendré par $f=(1,-1)$ et $Pf=(2p-1)f$. Si $G$ contient l'identité et l'échange des deux états, $Qf=0$ : sur l'espace centré, $QPQ=0$. L'écart multiplicatif passe de $1-|2p-1|$ à $1$.

### Preuve 10 — Le télescopage de Poisson fabrique une martingale

**Disponible à partir du :** 2026-11-30

**Source.** Cuny et Lin [10], proposition 2.2, et Brown, Rosenthal et Zhou [4], section 2.1. La preuve ci-dessous établit la décomposition et sa variance; le TCL de martingale est ensuite utilisé comme théorème extérieur.

- [4] Austin Brown, Jeffrey S. Rosenthal et Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, section 2.1, théorèmes 2.1, 2.5 et 2.6.
- [10] Christophe Cuny et Michael Lin, *Global Central Limit Theorems for Markov Chains with Normal Transition Operator*, propositions 2.1 et 2.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit une chaîne stationnaire de loi $\pi$, de noyau $P$, et $u\in L^2(\pi)$. Pour $h=(I-P)u$ et $S_n=\sum_{k=0}^{n-1}h(X_k)$, posons
$$
D_{k+1}=u(X_{k+1})-Pu(X_k),\qquad M_n=\sum_{k=0}^{n-1}D_{k+1}.
$$
Alors $(M_n)$ est une martingale de carré intégrable et
$$
S_n=M_n+u(X_0)-u(X_n),\qquad
\mathbb E_\pi[D_1^2]=\|u\|_2^2-\|Pu\|_2^2.
$$
Si la chaîne est en outre ergodique, le TCL pour les différences de martingale stationnaires ergodiques donne $S_n/\sqrt n\Rightarrow\mathcal N(0,\mathbb E[D_1^2])$.

**Résultat admis : TCL de martingale.** Si $(D_k)$ est une suite stationnaire et ergodique de différences de martingale de carré intégrable pour sa filtration naturelle, alors
$$
\frac1{\sqrt n}\sum_{k=1}^n D_k\Rightarrow\mathcal N(0,\mathbb E[D_1^2]).
$$
**Preuve.**

#### Preuve
Avec $\mathcal F_k=\sigma(X_0,\ldots,X_k)$, la propriété de Markov donne $\mathbb E[u(X_{k+1})\mid\mathcal F_k]=Pu(X_k)$. Ainsi $\mathbb E[D_{k+1}\mid\mathcal F_k]=0$. La stationnarité et Jensen assurent que $D_{k+1}\in L^2$.
Pour chaque $k$, on vérifie directement
$$
h(X_k)=u(X_k)-Pu(X_k)
=D_{k+1}+u(X_k)-u(X_{k+1}).
$$
La somme des derniers termes télescope, ce qui donne la décomposition annoncée. Ensuite, par l'identité de variance conditionnelle,
$$
\mathbb E[D_1^2]
=\mathbb E[u(X_1)^2]-\mathbb E[(Pu(X_0))^2]
=\|u\|_2^2-\|Pu\|_2^2.
$$
Le second terme de la décomposition est négligeable à l'échelle $\sqrt n$ : la stationnarité et Markov donnent, pour $\varepsilon>0$,
$$
\mathbb P\!\left(\frac{|u(X_0)-u(X_n)|}{\sqrt n}>\varepsilon\right)
\le\frac{\mathbb E[|u(X_0)-u(X_n)|^2]}{n\varepsilon^2}
\le\frac{4\|u\|_2^2}{n\varepsilon^2}.
$$
Enfin, les différences de martingale sont stationnaires et ergodiques lorsque la chaîne l'est. Le TCL de martingale cité dans l'énoncé s'applique à $M_n/\sqrt n$; le lemme de Slutsky permet d'ajouter le reste négligeable.
#### Le point subtil
Dans le théorème 2.1 de [4], la solution $u$ peut ne pas être dans $L^2(\pi)$, ni même dans $L^1(\pi)$. Si elle est finie presque sûrement, $u(X_n)/\sqrt n\to0$ en probabilité par stationnarité; mais il faut alors justifier séparément que l'incrément $D_{k+1}$ est dans $L^2$. C'est précisément l'une des difficultés résolues par le théorème de [4]. La preuve ci-dessus ne prétend pas établir ce théorème général.

### Preuve 11 — Pourquoi une loi de Metropolis est réversible

**Disponible à partir du :** 2026-11-30

**Source.** Milinanni et Nyquist [2], section 2.3; Brown et Jones [3], section 2. Cette identité élémentaire alimente les deux articles. Nous traitons des densités strictement positives.

- [2] Federica Milinanni et Pierre Nyquist, *A Large Deviation Principle for the Empirical Measures of Metropolis–Hastings Chains*, section 2.3, théorème 4.1 et lemme 5.2.
- [3] Austin Brown et Galin L. Jones, *Exact Convergence Analysis for Metropolis-Hastings Independence Samplers in Wasserstein Distances*, section 2, théorème 1 et proposition 1.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soient $\pi(x)$ une densité cible et $q(x,y)$ une densité de proposition, toutes deux strictement positives. L'algorithme accepte $y$ depuis $x$ avec probabilité
$$
\alpha(x,y)=1\wedge\frac{\pi(y)q(y,x)}{\pi(x)q(x,y)}.
$$
Montrer que le noyau de Metropolis–Hastings correspondant est réversible pour $\pi$.

**Preuve.**

La densité du flux accepté de $x$ vers $y$ sous la loi stationnaire candidate est
$$
\pi(x)q(x,y)\alpha(x,y)
=\min\{\pi(x)q(x,y),\pi(y)q(y,x)\}.
$$
Le membre de droite ne change pas si l'on échange $x$ et $y$ : les flux acceptés sont donc symétriques. Les rejets forment une mesure portée par la diagonale $(x,x)$, elle aussi symétrique. Le flux complet $\pi(dx)P(x,dy)$ est donc symétrique, ce qui est exactement la réversibilité. En intégrant la première coordonnée, on trouve $\pi P=\pi$.
La beauté de cette identité tient à ce que le rapport d'acceptation peut paraître compliqué, mais que son produit par le flux proposé se réduit à un minimum. L'algorithme ne conserve que la partie commune aux flux proposés dans les deux sens.

### Preuve 12 — Un noyau de Metropolis à proposition fixe est Feller

**Disponible à partir du :** 2026-11-30

**Source.** Milinanni et Nyquist [2], lemme 5.2. Nous donnons un cas particulier aux hypothèses faciles à vérifier, et non l'ensemble de leurs hypothèses.

- [2] Federica Milinanni et Pierre Nyquist, *A Large Deviation Principle for the Empirical Measures of Metropolis–Hastings Chains*, section 2.3, théorème 4.1 et lemme 5.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Sur $\mathbb R^d$, supposons que $\pi$ et $q$ soient des densités continues strictement positives, avec proposition indépendante $q$. Alors le noyau de Metropolis indépendant $P$ transforme toute fonction $f$ continue bornée en une fonction $Pf$ continue bornée.
**Preuve.**

#### Preuve
Posons $w=\pi/q$. Par positivité et continuité, $w$ est continue et strictement positive; pour chaque $y$, l'application $x\mapsto\alpha(x,y)=1\wedge w(y)/w(x)$ est continue. Le noyau satisfait
$$
Pf(x)=\int f(y)\alpha(x,y)q(y)\,dy
+f(x)\left[1-\int\alpha(x,y)q(y)\,dy\right].
$$
Prenons une suite $x_j\to x$. Pour chaque $y$, $\alpha(x_j,y)\to\alpha(x,y)$ et $|\alpha(x_j,y)|\le1$. Les intégrandes sont dominés respectivement par $\|f\|_\infty q(y)$ et $q(y)$, qui sont intégrables. Le théorème de convergence dominée montre donc la convergence des deux intégrales. Comme $f(x_j)\to f(x)$, on obtient $Pf(x_j)\to Pf(x)$. Enfin $|Pf|\le\|f\|_\infty$ puisque $P$ est un noyau de probabilité.
La démonstration sépare les deux mécanismes de l'algorithme : transition acceptée et rejet sur place. Elle évite notamment de supposer, sans le vérifier, que la probabilité de rejet est continue : cette continuité résulte ici de la seconde application de la convergence dominée.

### Preuve 13 — Temps d'arrêt : une borne de sortie par sous-martingale

**Disponible à partir du :** 2026-11-30

**Source.** Brešar, Mijatović et Roberts [7], lemme 2.9. Voici une version simplifiée sans dépassement, qui met en évidence le mécanisme de la preuve; l'article traite des sauts avec dépassement et des hypothèses plus générales.

- [7] Miha Brešar, Aleksandar Mijatović et Gareth Roberts, *Ergodic Central Limit Theorem for Subgeometric Markov Chains*, lemme 2.9.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $(Z_n)$ une chaîne sur $[a,b]$ et $\tau=\inf\{n\ge0:Z_n\in\{a,b\}\}$. Supposons que $\tau<\infty$ presque sûrement et que $(Z_{n\wedge\tau})$ soit une sous-martingale. Alors, pour un départ $Z_0=z\in[a,b]$,
$$
\mathbb P_z(Z_\tau=b)\ge\frac{z-a}{b-a}.
$$
**Preuve.**

#### Preuve
Pour tout $n$, la propriété de sous-martingale donne $\mathbb E_z[Z_{n\wedge\tau}]\ge z$. Puisque $Z_{n\wedge\tau}\in[a,b]$ et $\tau<\infty$ presque sûrement, la convergence dominée permet de passer à la limite : $\mathbb E_z[Z_\tau]\ge z$. Si $p=\mathbb P_z(Z_\tau=b)$, alors $Z_\tau$ ne prend que les valeurs $a$ et $b$, donc $\mathbb E_z[Z_\tau]=bp+a(1-p)$. En réarrangeant, $p\ge(z-a)/(b-a)$.
Ce raisonnement montre pourquoi un écart positif entre la valeur initiale et le niveau inférieur force une certaine chance de sortie par le haut. Dans [7], l'argument doit aussi contrôler la valeur au moment où le processus dépasse le seuil supérieur; la borne de dépassement est essentielle et ne doit pas être ignorée si des sauts sont possibles.

### Preuve 14 — La formule de Cesàro pour les variances

**Disponible à partir du :** 2026-11-30

**Source.** Brown, Rosenthal et Zhou [4], section 3.1. Une identité algébrique explique pourquoi une série de covariances donne une variance asymptotique.

- [4] Austin Brown, Jeffrey S. Rosenthal et Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, section 2.1, théorèmes 2.1, 2.5 et 2.6.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $(X_n)$ une chaîne stationnaire de loi $\pi$. Supposons $h\in L^2(\pi)$ et $\pi(h)=0$. Posons $\gamma_k=\mathbb E_\pi[h(X_0)h(X_k)]$, $B_m=\gamma_0+2\sum_{k=1}^m\gamma_k$ et $S_n=\sum_{i=0}^{n-1}h(X_i)$. Montrer que
$$
\frac1n\operatorname{Var}(S_n)
=\gamma_0+2\sum_{k=1}^{n-1}\left(1-\frac{k}{n}\right)\gamma_k
=\frac1n\sum_{m=0}^{n-1}B_m.
$$
Montrer aussi que si $B_m\to B\in\mathbb R$, alors $\operatorname{Var}(S_n)/n\to B$.

**Preuve.**

Pour vérifier la première égalité, développons le carré. Il y a $n$ termes diagonaux de covariance $\gamma_0$. Pour chaque décalage $k\ge1$, il y a exactement $n-k$ couples $(i,i+k)$, chacun apparaissant deux fois dans le carré. Pour la seconde égalité, la covariance $\gamma_k$ apparaît dans $B_k,B_{k+1},\ldots,B_{n-1}$, soit $n-k$ fois.
Si $B_m\to B\in\mathbb R$, le théorème de Cesàro donne donc $\operatorname{Var}(S_n)/n\to B$. Pour le voir directement, séparons la moyenne en les $M$ premiers termes et le reste. Pour $M$ fixé, la contribution des $M$ premiers écarts $(B_m-B)$ divisée par $n$ tend vers zéro; pour $M$ assez grand, tous les autres écarts sont uniformément petits. Il est important de ne pas inverser le raisonnement : la convergence des moyennes de Cesàro ne garantit pas en général la convergence de la suite $(B_m)$ elle-même.

### Preuve 15 — Uniformiser des estimations par le théorème de Baire

**Disponible à partir du :** 2026-11-30

**Source.** Cuny et Lin [10], proposition 2.1, implication (iii) vers (iv). Nous montrons le mécanisme de cette implication pour l'espace $L^2_0(\pi)$.

- [10] Christophe Cuny et Michael Lin, *Global Central Limit Theorems for Markov Chains with Normal Transition Operator*, propositions 2.1 et 2.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $(X_n)$ stationnaire de loi $\pi$. Pour $f\in L^2_0(\pi)$, notons $Z_n(f)=n^{-1/2}\sum_{k=0}^{n-1}f(X_k)$. Si pour chaque $f$ fixée la suite $(Z_n(f))_n$ est tendue, alors il existe une fonction $c:(0,\infty)\to[0,1]$, décroissante et tendant vers zéro à l'infini, telle que
$$
\sup_{n\ge1}\mathbb P\bigl(|Z_n(f)|>a\|f\|_2\bigr)\le c(a)
\quad\text{pour toute }f\in L^2_0(\pi)\text{ et tout }a>0.
$$
La conclusion est bien plus uniforme que l'hypothèse : une même fonction contrôle simultanément toutes les fonctions $f$.
**Preuve.**

#### Preuve
Fixons $\varepsilon>0$. Pour $m\in\mathbb N$, considérons
$$
F_m=\left\{f\in L^2_0(\pi):\sup_{n\ge1}\mathbb P(|Z_n(f)|>m)\le\varepsilon\right\}.
$$
Ces ensembles recouvrent $L^2_0(\pi)$ grâce à la tension supposée pour chaque $f$. Ils sont fermés. En effet, si $f_j\to f$ dans $L^2(\pi)$, alors, pour $n$ fixé, la stationnarité et l'inégalité triangulaire donnent
$$
\|Z_n(f_j)-Z_n(f)\|_{L^2(\mathbb P_\pi)}
\le\sqrt n\,\|f_j-f\|_2\longrightarrow0.
$$
Ainsi $Z_n(f_j)\to Z_n(f)$ en probabilité. La semi-continuité inférieure de la probabilité d'un ouvert donne $\mathbb P(|Z_n(f)|>m)\le\liminf_j\mathbb P(|Z_n(f_j)|>m)$. Cette inégalité vaut pour chaque $n$, ce qui prouve la fermeture.
L'espace $L^2_0(\pi)$ est complet. Par le théorème de Baire, l'un des fermés $F_m$ contient une boule ouverte $B(f_0,r)$. Pour toute $g$ avec $\|g\|_2<r$, les fonctions $f_0+g$ et $f_0$ sont dans $F_m$. Par linéarité,
$$
\mathbb P(|Z_n(g)|>2m)
\le\mathbb P(|Z_n(f_0+g)|>m)+\mathbb P(|Z_n(f_0)|>m)
\le2\varepsilon
$$
uniformément en $n$. Pour $f\ne0$, appliquer cette inégalité à $g=rf/(2\|f\|_2)$ donne
$$
\sup_n\mathbb P\!\left(|Z_n(f)|>\frac{4m}{r}\|f\|_2\right)\le2\varepsilon.
$$
Enfin, définissons $c(a)$ comme le supremum de ces probabilités sur $n$ et sur les fonctions $f\ne0$. Cette fonction est décroissante et, puisque $\varepsilon$ est arbitraire, elle tend vers zéro. Le cas $f=0$ est immédiat. La preuve est un analogue probabiliste du principe de la borne uniforme : Baire transforme une propriété ponctuelle en une estimation valable sur une boule, puis la linéarité la transporte à tout l'espace.

### Preuve 16 — Comparer les énergies de $T$ et de $T^*T$

**Disponible à partir du :** 2026-11-30

**Source.** Gao, Roberts et Wang [9], lemmes 2.1 et 2.2. Nous travaillons avec des fonctions réelles et un noyau invariant.

- [9] Mengxi Gao, Gareth O. Roberts et Andi Q. Wang, *Weak Poincaré Inequalities for Two-Component Deterministic-Scan Metropolis-within-Gibbs Samplers*, section 2 et théorèmes 2.1 et 2.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $T$ un noyau de Markov invariant pour $\pi$, et soit $\mathcal E(T,f)=\|f\|_2^2-\langle f,Tf\rangle_\pi$. Montrer que, pour toute fonction réelle $f\in L^2(\pi)$,
$$
\mathcal E(T^*T,f)\le 2\mathcal E(T,f).
$$
Si, de plus, $T$ est réversible et positif, montrer que
$$
\mathcal E(T^2,f)\ge \mathcal E(T,f).
$$

**Preuve.**

#### Première inégalité : sans réversibilité
Pour tout $f\in L^2(\pi)$,
$$
\mathcal E(T^*T,f)=\|f\|_2^2-\|Tf\|_2^2
\le2\bigl(\|f\|_2^2-\langle f,Tf\rangle_\pi\bigr)=2\mathcal E(T,f).
$$
En effet, en développant la norme du résidu,
$$
2\mathcal E(T,f)-\mathcal E(T^*T,f)
=\|f\|_2^2-2\langle f,Tf\rangle_\pi+\|Tf\|_2^2
=\|f-Tf\|_2^2\ge0.
$$
Le fait que $T$ soit une contraction suit de Jensen et de l'invariance de $\pi$. L'énergie de $T^*T$ est donc elle-même positive. L'identité ci-dessus est plus précise que l'inégalité : elle dit exactement ce qui est perdu dans la comparaison.
#### Seconde inégalité : si $T$ est réversible et positif
Supposons $T=T^*$ et $\langle f,Tf\rangle_\pi\ge0$ pour tout $f$. Comme $T$ est une contraction, le spectre de $T$ est dans $[0,1]$. Le théorème spectral donne une mesure positive $\mu_f$ sur $[0,1]$ telle que
$$
\mathcal E(T^2,f)=\int_0^1(1-\lambda^2)\,\mu_f(d\lambda)
\ge\int_0^1(1-\lambda)\,\mu_f(d\lambda)
=\mathcal E(T,f).
$$
L'inégalité scalaire utilisée est simplement $1-\lambda^2\ge1-\lambda$ pour $\lambda\in[0,1]$. Sans positivité, elle peut être fausse : pour un mode de valeur propre $-1$, l'énergie de $T$ vaut $2$ fois la norme au carré alors que celle de $T^2$ est nulle. Cela explique le rôle exact de l'hypothèse de positivité.

### Preuve 17 — Une borne de convergence uniforme par minorisation

**Disponible à partir du :** 2026-11-30

**Source.** Brown et Jones [3], théorème 1, pour la borne supérieure; la formulation ci-dessous se concentre sur le noyau de Metropolis indépendant.

- [3] Austin Brown et Galin L. Jones, *Exact Convergence Analysis for Metropolis-Hastings Independence Samplers in Wasserstein Distances*, section 2, théorème 1 et proposition 1.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soient $\pi$ une densité cible et $q$ une densité de proposition strictement positives. Le noyau de Metropolis indépendant $P$ propose selon $q$ et accepte $y$ depuis $x$ avec probabilité $\alpha(x,y)=1\wedge w(y)/w(x)$, où $w=\pi/q$.

Supposons que $w=\pi/q\le M<\infty$ partout et posons $\varepsilon=1/M$. Alors, pour toutes lois initiales $\mu,\nu$,
$$
\|\mu P^n-\nu P^n\|_{\mathrm{TV}}\le(1-\varepsilon)^n\|\mu-\nu\|_{\mathrm{TV}},
$$
où $\|\mu-\nu\|_{\mathrm{TV}}=\sup_A|\mu(A)-\nu(A)|$. En particulier, avec $\nu=\pi$, la convergence est géométrique uniformément en $\mu$.
**Preuve.**

#### Preuve
Pour chaque $x,y$, puisque $w(x)\le M$ et $w(y)\le M$,
$$
\alpha(x,y)=1\wedge\frac{w(y)}{w(x)}\ge\frac{w(y)}{M}.
$$
Le flux accepté domine donc $q(y)w(y)\,dy/M=\varepsilon\pi(dy)$, d'où $P(x,\cdot)\ge\varepsilon\pi(\cdot)$. Si $\varepsilon=1$, cette minorisation impose $P(x,\cdot)=\pi$ et la conclusion est immédiate. Sinon, définissons
$$
R(x,\cdot)=\frac{P(x,\cdot)-\varepsilon\pi(\cdot)}{1-\varepsilon}.
$$
C'est un noyau de Markov et $P=\varepsilon\Pi+(1-\varepsilon)R$. Comme $\mu\Pi=\nu\Pi=\pi$, on obtient $\mu P-\nu P=(1-\varepsilon)(\mu R-\nu R)$. Tout noyau de Markov contracte la variation totale : pour tout ensemble $A$, $0\le R(x,A)\le1$, donc $|\int R(x,A)(\mu-\nu)(dx)|\le\|\mu-\nu\|_{\mathrm{TV}}$. En itérant, on obtient la borne.
Cette preuve peut se lire comme une régénération : à chaque étape, une composante commune de poids $\varepsilon$ efface la dépendance à l'état courant. La décomposition est un outil d'analyse; elle ne suppose pas que l'algorithme connaisse ou calcule effectivement $M$.

### Preuve 18 — Une fonction caractéristique équicontinue grâce à la tension

**Disponible à partir du :** 2026-11-30

**Source.** Brown, Rosenthal et Zhou [4], lemme A.2. Nous montrons la propriété uniforme utilisée dans le papier; elle ne suppose aucune existence de moment.

- [4] Austin Brown, Jeffrey S. Rosenthal et Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, section 2.1, théorèmes 2.1, 2.5 et 2.6.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Si une famille de variables réelles $(Z_i)_{i\in I}$ est tendue, leurs fonctions caractéristiques $\varphi_i(t)=\mathbb E[e^{itZ_i}]$ sont uniformément équicontinues sur $\mathbb R$ : pour tout $\varepsilon>0$, un même $\delta>0$ convient à tous les indices et à tous les points $s,t$.
**Preuve.**

Pour établir la borne, séparons l'événement $\{|Z_i|\le R\}$ de son complémentaire. Comme $|e^{ia}-e^{ib}|\le\min(2,|a-b|)$,
$$
|\varphi_i(t)-\varphi_i(s)|
\le R|t-s|+2\mathbb P(|Z_i|>R).
$$
Pour $\varepsilon>0$, la tension permet de choisir $R\ge1$ avec $\sup_i\mathbb P(|Z_i|>R)<\varepsilon/4$. Puis $\delta=\varepsilon/(2R)$ rend le premier terme strictement inférieur à $\varepsilon/2$ dès que $|t-s|<\delta$. Le deuxième l'est aussi. Ces choix sont indépendants de $i,s,t$.
Dans [4], seule l'équicontinuité en $0$ est nécessaire : $\varphi_i(0)=1$, donc elle fournit un petit $t\ne0$ pour lequel toutes les $\varphi_i(t)$ restent proches de $1$. C'est cette propriété qui permet de diviser par leurs moyennes sans risquer un dénominateur nul.

### Preuve 19 — Construire une solution de Poisson à partir de la seule tension

**Disponible à partir du :** 2026-11-30

**Source.** Brown, Rosenthal et Zhou [4], théorème 2.1, implication (i) vers (iii). Cette preuve utilise comme résultat préalable le lemme 2.2 de [4], issu d'un théorème de Neveu. Ce lemme, profond, est énoncé précisément ci-dessous; sa propre démonstration n'est pas reproduite. Le reste de l'implication est démontré.

- [4] Austin Brown, Jeffrey S. Rosenthal et Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, section 2.1, théorèmes 2.1, 2.5 et 2.6.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** L'espace d'états est polonais et « ergodique » signifie $\phi$-irréductible et apériodique. Soit $(X_n)$ une chaîne de Markov stationnaire ergodique de noyau $P$ et de loi $\pi$. Soit $h\in L^1(\pi)$ et $S_n=\sum_{k=0}^{n-1}h(X_k)$. Supposons $(S_n/\sqrt n)$ tendue. Alors $\pi(h)=0$ et il existe une fonction mesurable finie $u$ telle que $P|u|<\infty$ et $(I-P)u=h$, $\pi$-presque partout, tandis que $d(x,y)=u(y)-Pu(x)$ est dans $L^2(\Gamma)$, avec $\Gamma(dx,dy)=\pi(dx)P(x,dy)$.

**Résultat admis : lemme 2.2 de [4].** Il existe une fonction mesurable $a$ vérifiant $0<a\le1$, une probabilité $\rho(dx)=a(x)\pi(dx)/\pi(a)$ et un opérateur linéaire $\mathcal U$ défini sur les fonctions centrées de $L^1(\pi)$. Pour toute telle fonction $f$, $\mathcal Uf$ est finie $\pi$-presque partout, $P|\mathcal Uf|<\infty$, $(I-P)\mathcal Uf=f$ et $\rho(\mathcal Uf)=0$. De plus, $\mathcal U$ est continu de $L^1(\pi)$ vers $L^1(a\pi)$ et, pour toute fonction $v\in L^1(\pi)$,
$$
\mathcal U[(I-P)v]=v-\rho(v).
$$

**Preuve.**

#### Lemme préliminaire : tension et équicontinuité

Si une famille de variables réelles $(Z_i)_{i\in I}$ est tendue, leurs fonctions caractéristiques $\varphi_i(t)=\mathbb E[e^{itZ_i}]$ sont uniformément équicontinues sur $\mathbb R$ : pour tout $\varepsilon>0$, un même $\delta>0$ convient à tous les indices et à tous les points $s,t$.
Pour établir la borne, séparons l'événement $\{|Z_i|\le R\}$ de son complémentaire. Comme $|e^{ia}-e^{ib}|\le\min(2,|a-b|)$,
$$
|\varphi_i(t)-\varphi_i(s)|
\le R|t-s|+2\mathbb P(|Z_i|>R).
$$
Pour $\varepsilon>0$, la tension permet de choisir $R\ge1$ avec $\sup_i\mathbb P(|Z_i|>R)<\varepsilon/4$. Puis $\delta=\varepsilon/(2R)$ rend le premier terme strictement inférieur à $\varepsilon/2$ dès que $|t-s|<\delta$. Le deuxième l'est aussi. Ces choix sont indépendants de $i,s,t$.
Dans [4], seule l'équicontinuité en $0$ est nécessaire : $\varphi_i(0)=1$, donc elle fournit un petit $t\ne0$ pour lequel toutes les $\varphi_i(t)$ restent proches de $1$. C'est cette propriété qui permet de diviser par leurs moyennes sans risquer un dénominateur nul.

#### L'outil extérieur : l'inverse de Poisson normalisé
Ces propriétés restent vraies pour une fonction complexe en les appliquant à ses parties réelle et imaginaire. Comme $a>0$ presque partout, $a\pi$ et $\pi$ sont équivalentes. La convergence dans $L^1(a\pi)$ implique donc la convergence en $\pi$-probabilité : sur $\{a\ge\eta\}$ elle se déduit de Markov, tandis que $\pi(a<\eta)\to0$ lorsque $\eta\downarrow0$.
#### Étape 1 : arrêter la somme à un temps géométrique
Pour $p\in(0,1)$, prenons $N_p$ indépendante de la chaîne avec $\mathbb P(N_p=n)=p(1-p)^{n-1}$. Posons $Y_n=S_n/\sqrt n$. Puisque $\mathbb E[pN_p]=1$, Markov donne $\mathbb P(pN_p>K)\le1/K$ pour tout $K>0$. Par indépendance, $Y_{N_p}$ est un mélange des lois des $Y_n$ et la famille $(Y_{N_p})_{0<p<1}$ est tendue. Le produit de deux familles de variables tendues est tendu, car
$$
\mathbb P(|AB|>R)\le\mathbb P(|A|>K)+\mathbb P(|B|>R/K).
$$
Il en résulte que $\sqrt p\,S_{N_p}=\sqrt{pN_p}\,Y_{N_p}$ est tendue uniformément en $p$. Le lemme préliminaire fournit un réel fixe $t\ne0$ tel que
$$
\left|\mathbb E_\pi[e^{it\sqrt p S_{N_p}}]-1\right|\le\frac12
\qquad\text{pour tout }p\in(0,1).
$$
#### Étape 2 : une fonction caractéristique conditionnelle
Écrivons $\theta=t\sqrt p$, $g_p(x)=\mathbb E_x[e^{i\theta S_{N_p}}]$ et $c_p=\pi(g_p)$. On a $|g_p|\le1$ et $|c_p|\ge1/2$. Conditionnons par rapport à la première étape et à l'événement $\{N_p=1\}$. Sur son complémentaire, la durée restante est géométrique de paramètre $p$ et indépendante du futur. Ainsi,
$$
g_p=e^{i\theta h}[p+(1-p)Pg_p].
$$
En multipliant par $e^{-i\theta h}$ et en réarrangeant, on obtient
$$
(I-P)g_p=(1-e^{-i\theta h})g_p+p(1-Pg_p).
$$
La fonction $g_p$ est complexe et bornée; nous en extrayons la partie réelle après normalisation :
$$
u_p=\operatorname{Re}\!\left(\frac{g_p}{i\theta c_p}\right),\qquad h_p=(I-P)u_p,\qquad d_p(x,y)=u_p(y)-Pu_p(x).
$$
Pour chaque $p$, $u_p$ et $h_p$ sont bornées et $\pi(h_p)=0$. Il ne faut toutefois pas supposer que les bornes sur $u_p$ sont uniformes en $p$ : le facteur $1/\theta$ peut diverger.
#### Étape 3 : le résidu tend vers $h$
Tout d'abord, l'équation précédente et $|1-e^{-iz}|\le|z|$ donnent
$$
\|(I-P)g_p\|_{L^1(\pi)}
\le|\theta|\pi(|h|)+2p\longrightarrow0.
$$
L'invariance de $\pi$ assure que $(I-P)g_p$ est centrée. Le lemme de Neveu donne donc
$$
g_p-\rho(g_p)=\mathcal U[(I-P)g_p]\longrightarrow0
\quad\text{en }\pi\text{-probabilité}.
$$
La différence est bornée en module par $2$ : la convergence a également lieu dans $L^1(\pi)$. Comme $c_p=\pi(g_p)$, on a $|c_p-\rho(g_p)|\le\pi(|g_p-\rho(g_p)|)\to0$. La borne inférieure sur $|c_p|$ entraîne
$$
\left\|\frac{g_p}{c_p}-1\right\|_{L^1(\pi)}
\le2\pi(|g_p-\rho(g_p)|)+2|c_p-\rho(g_p)|\longrightarrow0.
$$
Cela signifie que $g_p$ devient proche d'une constante dépendant éventuellement de $p$; on ne prétend pas que cette constante possède une limite.
En divisant l'identité de l'étape 2 par $i\theta c_p$ puis en prenant la partie réelle,
$$
h_p=\operatorname{Re}\left[
\frac{1-e^{-i\theta h}}{i\theta}\frac{g_p}{c_p}
+\frac{p(1-Pg_p)}{i\theta c_p}
\right].
$$
Le premier facteur tend ponctuellement vers $h$, le deuxième vers $1$ en probabilité, et le dernier terme est borné en module par $4\sqrt p/|t|$. Ainsi $h_p\to h$ en $\pi$-probabilité. En outre, $|h_p|\le2|h|+4/|t|$, une borne intégrable indépendante de $p$. Les $h_p$ sont donc uniformément intégrables; la convergence en probabilité entraîne $h_p\to h$ dans $L^1(\pi)$. Comme chaque $h_p$ est centrée, $\pi(h)=0$.
#### Étape 4 : contrôle quadratique des incréments
Une variance conditionnelle et la stationnarité donnent
$$
\int|g_p(y)-Pg_p(x)|^2\,\Gamma(dx,dy)
=\|g_p\|_2^2-\|Pg_p\|_2^2.
$$
L'équation pour $g_p$ et Jensen, appliquée au mélange de $1$ et $Pg_p$, donnent $|g_p|^2\le p+(1-p)|Pg_p|^2$. Après intégration, la différence de normes précédente est donc au plus $p$. Puisque prendre une partie réelle ne peut augmenter le module,
$$
\|d_p\|_{L^2(\Gamma)}^2
\le\frac{p}{\theta^2|c_p|^2}
\le\frac4{t^2}.
$$
Le facteur $p$ de la variance compense exactement le facteur $\theta^2=t^2p$ au dénominateur : c'est ici que l'échelle $\sqrt p$ joue son rôle.
#### Étape 5 : passer à la limite sans supposer $u\in L^1(\pi)$
Posons $u=\mathcal Uh$ et $v_p=\mathcal Uh_p$. Le lemme donne $v_p\to u$ en $\pi$-probabilité et $v_p=u_p-\rho(u_p)$. Comme $(I-P)u_p=h_p$, les constantes s'éliminent dans l'identité
$$
d_p(x,y)=v_p(y)-v_p(x)+h_p(x).
$$
Les deux marginales de $\Gamma$ valent $\pi$ : la première par définition, la seconde par invariance. Par conséquent, $d_p$ converge en $\Gamma$-probabilité vers $u(y)-u(x)+h(x)=u(y)-Pu(x)$. On choisit une suite $p_j\downarrow0$ puis une sous-suite pour laquelle la convergence est $\Gamma$-presque sûre. Fatou et la borne précédente montrent
$$
\int|u(y)-Pu(x)|^2\,\Gamma(dx,dy)
\le\liminf_j\|d_{p_j}\|_2^2\le4/t^2.
$$
Les autres propriétés de $u$ viennent de l'inverse de Poisson. La preuve est terminée : la tension des sommes a produit un incrément de martingale de carré intégrable sans hypothèse $h\in L^2(\pi)$.

### Preuve 20 — Des différences bornées à la concentration : le cas indépendant

**Disponible à partir du :** 2026-11-30

**Source.** Dedecker et Gouëzel [1], théorème 2, dans le cas particulier d'une chaîne dont les états successifs sont indépendants. La preuve générale de [1] traite les chaînes géométriquement ergodiques et nécessite des arguments de retour et de couplage absents ci-dessous.

- [1] Jérôme Dedecker et Sébastien Gouëzel, *Subgaussian Concentration Inequalities for Geometrically Ergodic Markov Chains*, théorème 2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soient $X_1,\ldots,X_n$ indépendantes et $F$ une fonction telle que changer uniquement la $i$-ième coordonnée modifie $F$ d'au plus $c_i$. Alors, pour tout $r>0$,
$$
\mathbb P\bigl(|F(X_1,\ldots,X_n)-\mathbb EF|\ge r\bigr)
\le2\exp\left(-\frac{2r^2}{\sum_{i=1}^n c_i^2}\right),
$$
avec l'interprétation évidente si toutes les constantes sont nulles.
**Preuve.**

#### Un lemme exponentiel
Si une variable centrée $Y$ est presque sûrement dans un intervalle $[a,b]$ de longueur $c$, alors $\mathbb E[e^{\lambda Y}]\le e^{\lambda^2c^2/8}$. Pour le voir, posons $\Lambda(\lambda)=\log\mathbb E[e^{\lambda Y}]$. Sous la loi exponentiellement inclinée par $e^{\lambda Y}$, $\Lambda''(\lambda)$ est la variance de $Y$. Pour toute variable $V\in[a,b]$, $\operatorname{Var}(V)\le(b-a)^2/4$ : en effet, $\operatorname{Var}(V)\le\mathbb E[(V-(a+b)/2)^2]$. Ainsi $\Lambda''\le c^2/4$, et comme $\Lambda(0)=\Lambda'(0)=0$, l'intégration deux fois donne la borne.
#### Preuve par martingale
Soit $\mathcal F_i=\sigma(X_1,\ldots,X_i)$ et $M_i=\mathbb E[F\mid\mathcal F_i]$. Alors $F-\mathbb EF=\sum_{i=1}^nD_i$, où $D_i=M_i-M_{i-1}$ et $\mathbb E[D_i\mid\mathcal F_{i-1}]=0$.
Fixons les $i-1$ premières coordonnées et considérons la fonction de $x_i$ obtenue en intégrant les coordonnées futures. L'indépendance garantit que leur loi ne dépend pas de $x_i$; la propriété de différences bornées garantit donc que cette fonction a une oscillation d'au plus $c_i$. Conditionnellement à $\mathcal F_{i-1}$, $D_i$ est centrée et appartient à un intervalle de longueur au plus $c_i$. Le lemme précédent, appliqué conditionnellement, donne
$$
\mathbb E[e^{\lambda D_i}\mid\mathcal F_{i-1}]
\le e^{\lambda^2c_i^2/8}.
$$
En conditionnant successivement, on en déduit
$$
\mathbb E[e^{\lambda(F-\mathbb EF)}]
\le\exp\left(\frac{\lambda^2}{8}\sum_{i=1}^nc_i^2\right).
$$
Pour $\lambda>0$, l'inégalité de Markov appliquée à l'exponentielle donne une borne de la queue supérieure. En choisissant $\lambda=4r/\sum_i c_i^2$, on obtient $\mathbb P(F-\mathbb EF\ge r)\le e^{-2r^2/\sum_i c_i^2}$. La même preuve pour $-F$ contrôle l'autre queue.
L'idée généralisée dans [1] est de conserver la décomposition en martingale tout en contrôlant l'influence d'une coordonnée sur un futur dépendant. Dans le cas indépendant, cette influence est exactement bornée par $c_i$; pour une chaîne, elle peut se propager et demande une analyse supplémentaire.

### Preuve 21 — Pourquoi un poids d'importance trop grand retarde la convergence

**Disponible à partir du :** 2026-11-30

**Source.** Austin Brown [6], section 3. La borne élémentaire ci-dessous est une conséquence directe de la construction de Metropolis indépendant, et non le théorème complet de profil de coupure de [6].

- [6] Austin Brown, *Convergence of Independence Metropolis-Hastings Algorithms in High Dimensions: Iteration Lengths, Cutoff Profiles, and Diagnostic Unreliability*, section 3.

**Énoncé.** Soient $Q$ la loi de proposition et $\Pi$ la cible, avec $\Pi\ll Q$ et $w=d\Pi/dQ$. Une chaîne de Metropolis indépendant démarre avec la loi $Q$. Pour tout $L>0$, posons $A_L=\{w\ge L\}$. Pour tout entier $T\ge0$,
$$
\|\mathcal L(X_T)-\Pi\|_{\mathrm{TV}}
\ge \Pi(A_L)-\frac{T+1}{L}.
$$
La borne peut être négative; elle est informative lorsque la cible charge une région $A_L$ que les propositions visitent trop rarement.
**Preuve.**

#### Preuve
Écrivons $Y_0$ pour l'état initial et $Y_1,\ldots,Y_T$ pour les propositions successives. Toutes ces variables ont pour loi marginale $Q$. Par construction, $X_T$ appartient à l'ensemble des valeurs $Y_0,\ldots,Y_T$, qu'il y ait eu ou non des rejets. Par l'union des événements,
$$
\mathbb P(X_T\in A_L)\le
\sum_{j=0}^T\mathbb P(Y_j\in A_L)=(T+1)Q(A_L).
$$
Or $\Pi(A_L)=\int_{A_L}w\,dQ\ge LQ(A_L)$, donc $Q(A_L)\le1/L$. En évaluant la différence entre les deux lois sur $A_L$, on obtient la borne.
Supposons maintenant que, pour une suite de problèmes, $H_n\to\infty$ et que $\log w_n/H_n\to1$ en $\Pi_n$-probabilité. Pour un $\eta\in(0,1/2)$, prenons $L_n=e^{(1-\eta)H_n}$ et $T_n=\lfloor e^{(1-2\eta)H_n}\rfloor$. Alors $\Pi_n(A_{L_n})\to1$ et $(T_n+1)/L_n\to0$. La distance en variation totale à l'instant $T_n$ tend donc vers $1$.
Le mécanisme est transparent : la cible se concentre sur des points dont le poids d'importance est exponentiellement grand, tandis que ces points sont exponentiellement rares sous la proposition. Un nombre trop petit de propositions n'a presque aucune chance d'en voir un. Cette minoration ne démontre ni la borne supérieure ni le profil de coupure étudiés dans [6].

### Preuve 22 — Une chaîne dépendante qui reste concentrée

**Disponible à partir du :** 2026-11-30

**Source.** Dedecker et Gouëzel [1], théorème 2. Nous démontrons ici une version particulière sous une hypothèse de contraction uniforme, plus forte que l'ergodicité géométrique générale considérée dans l'article.

- [1] Jérôme Dedecker et Sébastien Gouëzel, *Subgaussian Concentration Inequalities for Geometrically Ergodic Markov Chains*, théorème 2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $(X_i)_{1\le i\le n}$ une chaîne sur un espace fini, de noyau $P$. Supposons que, pour un $\delta<1$,
$$
\sup_{x,y}\|P(x,\cdot)-P(y,\cdot)\|_{\mathrm{TV}}\le\delta.
$$
Si $F$ a des différences bornées $c_1,\ldots,c_n$, alors, pour $r>0$,
$$
\mathbb P(|F-\mathbb EF|\ge r)\le
2\exp\left(-\frac{2r^2}{\sum_{i=1}^n b_i^2}\right),
\qquad b_i=\sum_{j=i}^n c_j\delta^{j-i}.
$$
En particulier, l'inégalité de Young pour les convolutions donne $\sum_i b_i^2\le(1-\delta)^{-2}\sum_i c_i^2$. L'indépendance correspond à $\delta=0$.
**Preuve.**

#### Lemme exponentiel

Si une variable centrée $Y$ est presque sûrement dans un intervalle $[a,b]$ de longueur $c$, alors $\mathbb E[e^{\lambda Y}]\le e^{\lambda^2c^2/8}$. Pour le voir, posons $\Lambda(\lambda)=\log\mathbb E[e^{\lambda Y}]$. Sous la loi exponentiellement inclinée par $e^{\lambda Y}$, $\Lambda''(\lambda)$ est la variance de $Y$. Pour toute variable $V\in[a,b]$, $\operatorname{Var}(V)\le(b-a)^2/4$ : en effet, $\operatorname{Var}(V)\le\mathbb E[(V-(a+b)/2)^2]$. Ainsi $\Lambda''\le c^2/4$, et comme $\Lambda(0)=\Lambda'(0)=0$, l'intégration deux fois donne la borne.

#### Preuve : coupler deux futurs
Sur un espace fini, deux lois $\mu,\nu$ admettent un couplage maximal $(U,V)$ tel que $\mathbb P(U\ne V)=\|\mu-\nu\|_{\mathrm{TV}}$. On le construit en mettant les deux variables égales sur leur masse commune $\min(\mu,\nu)$, puis en répartissant les masses résiduelles. Pour deux chaînes issues d'états $x,y$, à chaque étape on utilise un couplage maximal de leurs transitions; dès qu'elles se rencontrent, on les fait évoluer ensemble. Si elles sont distinctes, leur probabilité de rester distinctes à l'étape suivante est au plus $\delta$. Par récurrence,
$$
\mathbb P(X_j\ne X_j')\le\delta^{j-i},\qquad j\ge i,
$$
lorsque les deux chaînes sont initialisées aux états $x,y$ au temps $i$. Au temps initial, la borne vaut $1$.
#### Contrôler une différence de martingale
Prenons $M_i=\mathbb E[F\mid X_1,\ldots,X_i]$ et $D_i=M_i-M_{i-1}$. Fixons le passé jusqu'au temps $i-1$ et comparons deux valeurs possibles $x,y$ au temps $i$. Nous couplons leurs futurs selon la construction précédente. En changeant les coordonnées une par une,
$$
|F(x_1,\ldots,x_{i-1},X_i,\ldots,X_n)
-F(x_1,\ldots,x_{i-1},X_i',\ldots,X_n')|
\le\sum_{j=i}^nc_j\mathbf1_{\{X_j\ne X_j'\}}.
$$
Après espérance, la différence entre les deux espérances conditionnelles est au plus $b_i$. Ainsi, conditionnellement au passé, $D_i$ est centrée et contenue dans un intervalle de longueur au plus $b_i$. Le lemme exponentiel ci-dessus donne $\mathbb E[e^{\lambda D_i}\mid\mathcal F_{i-1}]\le e^{\lambda^2b_i^2/8}$. On itère cette estimation et on optimise $\lambda$, exactement comme dans le cas indépendant.
Cette preuve explique à la fois la similitude et la différence avec McDiarmid : un changement au temps $i$ peut affecter tous les temps futurs, mais le couplage fait décroître son influence géométriquement. Le théorème de [1] va au-delà de cette contraction uniforme.

### Preuve 23 — Une chaîne à deux états où la constante $4$ est optimale

**Disponible à partir du :** 2026-11-30

**Source.** Brown, Rosenthal et Zhou [4], proposition 2.7. Nous calculons la variance asymptotique par l'équation de Poisson plutôt que par une série spectrale.

- [4] Austin Brown, Jeffrey S. Rosenthal et Quan Zhou, *Markov Chain CLTs: Resolving Open Problems*, section 2.1, théorèmes 2.1, 2.5 et 2.6.
- [10] Christophe Cuny et Michael Lin, *Global Central Limit Theorems for Markov Chains with Normal Transition Operator*, propositions 2.1 et 2.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Sur $\{-1,1\}$, soit $P(x,x)=\delta$ et $P(x,-x)=1-\delta$, avec $0<\delta<1$. La loi invariante est uniforme et la chaîne $(X_n)$ est stationnaire. Pour $h(x)=x$ et $S_n=\sum_{k=0}^{n-1}h(X_k)$, le TCL a pour variance $\sigma^2=\delta/(1-\delta)$, tandis que $\operatorname{Var}(S_2)=4\delta$. Par conséquent, $\operatorname{Var}(S_2)/\sigma^2=4(1-\delta)\to4$ quand $\delta\downarrow0$.

**Résultat admis : décomposition de Poisson et TCL de martingale**, présenté notamment dans [10].

Soit une chaîne stationnaire de loi $\pi$, de noyau $P$, et $u\in L^2(\pi)$. Pour $h=(I-P)u$ et $S_n=\sum_{k=0}^{n-1}h(X_k)$, posons
$$
D_{k+1}=u(X_{k+1})-Pu(X_k),\qquad M_n=\sum_{k=0}^{n-1}D_{k+1}.
$$
Alors $(M_n)$ est une martingale de carré intégrable et
$$
S_n=M_n+u(X_0)-u(X_n),\qquad
\mathbb E_\pi[D_1^2]=\|u\|_2^2-\|Pu\|_2^2.
$$
Si la chaîne est en outre ergodique, le TCL pour les différences de martingale stationnaires ergodiques donne $S_n/\sqrt n\Rightarrow\mathcal N(0,\mathbb E[D_1^2])$.

**Preuve.**

#### Preuve
La matrice de transition est symétrique, donc la loi uniforme est invariante et la chaîne est réversible. L'espace est fini, la chaîne est irréductible et apériodique. Puis
$$
Ph(x)=\delta x+(1-\delta)(-x)=(2\delta-1)h(x).
$$
Posons $\lambda=2\delta-1$ et $u=h/(1-\lambda)$. On a $(I-P)u=h$. Le résultat rappelé ci-dessus s'applique et la variance du TCL est
$$
\sigma^2=\|u\|_2^2-\|Pu\|_2^2
=\frac{1-\lambda^2}{(1-\lambda)^2}
=\frac{1+\lambda}{1-\lambda}
=\frac{\delta}{1-\delta}.
$$
Par ailleurs, $S_2=X_0+X_1$ vaut $2X_0$ si la chaîne reste au même état et $0$ si elle change d'état. Comme le premier cas a probabilité $\delta$, $\mathbb E[S_2^2]=4\delta$; la moyenne étant nulle, c'est bien sa variance.
Lorsque $\delta$ est petit, la chaîne alterne presque systématiquement entre les deux états. Deux observations consécutives se compensent presque toujours, mais les rares répétitions produisent une variance ponctuelle. Le calcul montre que la constante $4$ de la borne de Brown, Rosenthal et Zhou ne peut pas être remplacée par une constante universelle plus petite.

### Preuve 24 — Conjuguer un noyau par des symétries ne diminue pas l'écart droit

**Disponible à partir du :** 2026-11-30

**Source.** Choi et Wang [11], théorème 3.1. Nous démontrons la partie monotone dans le cas d'un groupe fini; l'amélioration stricte et les bornes plus précises de l'article demandent des hypothèses supplémentaires.

- [11] Michael C. H. Choi et Youjia Wang, *Group-Averaged Markov Chains: Mixing Improvement*, théorèmes 3.1 et 3.2 et corollaire 3.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $P$ un noyau de Markov invariant pour $\pi$, et $G$ un groupe fini agissant sur l'espace d'états et préservant $\pi$. Pour $g\in G$, on définit $U_g f(x)=f(gx)$; ces opérateurs sont unitaires sur $L^2(\pi)$.

Définissons le noyau moyenné par conjugaison
$$
\overline P=\frac1{|G|}\sum_{g\in G}U_g P U_g^{-1}.
$$
Pour un noyau invariant $K$, définissons son écart spectral droit par
$$
\operatorname{Gap}_R(K)=\inf_{f\in L^2_0(\pi),\,\|f\|_2=1}
\bigl(1-\langle f,Kf\rangle_\pi\bigr).
$$
Alors $\operatorname{Gap}_R(\overline P)\ge\operatorname{Gap}_R(P)$.
**Preuve.**

Pour le vérifier, fixons $f\in L^2_0(\pi)$ de norme $1$. Chaque $U_g^{-1}f$ reste centrée et de norme $1$, car les $U_g$ sont unitaires et préservent les constantes. Pour chacun de ces vecteurs, la définition de l'infimum donne
$$
1-\langle U_g^{-1}f,P U_g^{-1}f\rangle_\pi
\ge\operatorname{Gap}_R(P).
$$
Par unitarité, le produit scalaire est égal à $\langle f,U_gPU_g^{-1}f\rangle_\pi$. En moyennant sur $g$, on obtient $1-\langle f,\overline Pf\rangle_\pi\ge\operatorname{Gap}_R(P)$. L'infimum sur $f$ termine la preuve.
L'argument est une forme de principe variationnel : chaque noyau conjugué a le même écart droit que $P$, et une moyenne d'énergies ne peut descendre sous leur borne commune. Cette conclusion ne garantit pas une amélioration stricte; par exemple, si $P$ commute avec toutes les symétries, $\overline P=P$.

### Preuve 25 — Le coût entropique nul caractérise l'équilibre

**Disponible à partir du :** 2026-11-30

**Source.** Milinanni et Nyquist [2], théorème 4.1 et définition de la fonction de taux. Nous établissons une propriété de cette formulation dans le cadre particulier d'un espace d'états fini irréductible.

- [2] Federica Milinanni et Pierre Nyquist, *A Large Deviation Principle for the Empirical Measures of Metropolis–Hastings Chains*, section 2.3, théorème 4.1 et lemme 5.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $P$ une matrice de transition irréductible sur un ensemble fini $E$, d'unique probabilité invariante $\pi$. Pour une probabilité $\nu$, définissons
$$
I(\nu)=\inf_{Q:\,\nu Q=\nu}
\sum_{x\in E}\nu(x)D\bigl(Q(x,\cdot)\,\|\,P(x,\cdot)\bigr),
$$
où $D$ est l'entropie relative, infinie si une transition de $Q$ est impossible sous $P$. Alors $I(\nu)\ge0$ et $I(\nu)=0$ si et seulement si $\nu=\pi$.
**Preuve.**

#### Preuve
Pour deux lois $q,p$ sur un ensemble fini, $D(q\|p)=\sum_{y:q(y)>0}q(y)\log(q(y)/p(y))$, avec la convention $D=\infty$ si $q(y)>0=p(y)$. L'inégalité $\log t\le t-1$ implique $D(q\|p)\ge0$; l'égalité a lieu exactement si $q=p$. Il s'ensuit immédiatement que $I(\nu)\ge0$, et que $I(\pi)=0$ en choisissant $Q=P$.
Réciproquement, supposons $I(\nu)=0$. L'ensemble des matrices stochastiques $Q$ telles que $\nu Q=\nu$ est fermé dans un produit fini de simplexes, donc compact; il est non vide, par exemple pour $Q(x,\cdot)=\nu$. Le coût est semi-continu inférieur, avec la convention infinie ci-dessus. Il atteint donc son infimum en une matrice $Q_\star$.
Chaque terme du coût étant positif, le coût nul impose $D(Q_\star(x,\cdot)\|P(x,\cdot))=0$ pour tout $x$ tel que $\nu(x)>0$. Pour ces $x$, les lignes de $Q_\star$ et de $P$ coïncident. Les autres lignes ne contribuent pas à $\nu Q_\star$; ainsi $\nu P=\nu Q_\star=\nu$. L'unicité de la probabilité invariante d'une matrice irréductible finie donne $\nu=\pi$.
Le résultat exprime l'interprétation de la fonction de taux : pour voir une loi empirique atypique $\nu$, on paie le coût entropique d'un noyau modifié qui la rend invariante. Ce coût n'est nul que si le noyau original suffit déjà. La preuve ne démontre pas à elle seule le principe de grandes déviations de [2].

### Preuve 26 — Une chaîne ergodique sans convergence uniforme dans $L^2$

**Disponible à partir du :** 2026-11-30

**Source.** Mak et Hobert [8], proposition 3.1 et discussion sur la convergence forte. L'exemple suivant explicite la différence entre les deux types de convergence pour une véritable chaîne de Markov.

- [8] Xavier Mak et James P. Hobert, *On the Existence of a Spectral Gap for Ergodic Markov Chains*, proposition 3.1.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Construire une chaîne de Markov ergodique de loi invariante $\pi$ telle que $P^k f\to\pi(f)$ dans $L^2(\pi)$ pour toute fonction $f$ fixée, mais que $\|P^k-\Pi\|_{2\to2}=1$ pour tout $k$.

**Résultats admis : convergence.** Pour une chaîne irréductible et apériodique sur un espace dénombrable, ayant une probabilité invariante $\pi$, les lois de transition convergent vers $\pi$ en variation totale depuis tout état. De plus, si $P$ est un noyau invariant pour $\pi$ tel que $P^k(x,\cdot)\to\pi$ en variation totale pour $\pi$-presque tout $x$, alors, pour toute $f\in L^2(\pi)$,
$$
\|P^k f-\pi(f)\|_{L^2(\pi)}\longrightarrow0.
$$
Cette dernière propriété est la partie analytique de la proposition 3.1 de [8].

**Preuve.**

#### Construction
Prenons $E=\{1,2,\ldots\}$, $a_n=2^{-n}$ et $\nu(n)=3\cdot4^{-n}$. Posons
$$
P(n,m)=(1-a_n)\mathbf1_{\{n=m\}}+a_n\nu(m),
\qquad \pi(n)=2^{-n}.
$$
Les deux suites $\nu$ et $\pi$ sont des probabilités. Depuis $n$, on reste sur place avec une probabilité très proche de $1$ pour $n$ grand; avec probabilité $a_n$, on tire un nouvel état selon $\nu$.
#### Réversibilité et ergodicité
Pour $n\ne m$,
$$
\pi(n)P(n,m)=2^{-n}2^{-n}\,3\cdot4^{-m}
=3\cdot4^{-n}4^{-m},
$$
ce qui est symétrique en $n,m$. L'équilibre détaillé est aussi trivial sur la diagonale. Ainsi $\pi$ est invariante et $P$ est réversible. Toutes les transitions ont une probabilité positive; la chaîne est irréductible et apériodique. Puisqu'elle possède une probabilité invariante, elle est positive récurrente et converge vers $\pi$ depuis tout état.
Par la proposition 3.1 de [8], $P^kf\to\pi(f)$ dans $L^2(\pi)$ pour toute fonction $f$ fixée.
#### Pourtant la norme opératorielle ne décroît pas
Pour chaque $n$, posons $f_n=\mathbf1_{\{n\}}-\pi(n)$. Alors $\|f_n\|_2^2=\pi(n)(1-\pi(n))$. En utilisant l'invariance et la formule de covariance,
$$
\frac{\langle f_n,P^k f_n\rangle_\pi}{\|f_n\|_2^2}
=\frac{P^k(n,\{n\})-\pi(n)}{1-\pi(n)}.
$$
La chaîne peut rester en $n$ pendant $k$ étapes sans jamais utiliser le tirage selon $\nu$; cette trajectoire a probabilité $(1-a_n)^k$. Pour $k$ fixé, quand $n\to\infty$, ce nombre tend vers $1$ et $\pi(n)\to0$. Le quotient ci-dessus tend donc vers $1$.
Par Cauchy–Schwarz, ce quotient est majoré par $\|(P^k-\Pi)f_n\|_2/\|f_n\|_2$, donc $\|P^k-\Pi\|_{2\to2}\ge1$. L'inégalité inverse suit de la contraction de Markov sur l'espace centré : $\|P^k-\Pi\|\le1$. Finalement, pour tout $k$,
$$
\|P^k-\Pi\|_{2\to2}=1.
$$
Chaque fonction fixée finit par oublier son point de départ, mais pour chaque temps $k$ on peut choisir un état $n$ tellement collant que la fonction concentrée autour de cet état n'a presque pas bougé. C'est l'ordre des quantificateurs qui change : « pour tout $f$, puis $k$ grand » ne signifie pas « pour $k$ grand, uniformément en $f$ ».

### Preuve 27 — La formule exponentielle de l'entropie relative

**Disponible à partir du :** 2026-11-30

**Source.** Milinanni et Nyquist [2], formulation variationnelle de l'entropie dans l'étude des grandes déviations. Nous démontrons l'identité sur un espace fini.

- [2] Federica Milinanni et Pierre Nyquist, *A Large Deviation Principle for the Empirical Measures of Metropolis–Hastings Chains*, section 2.3, théorème 4.1 et lemme 5.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Soit $p$ une probabilité strictement positive sur l'ensemble fini $E$ et $F:E\to\mathbb R$. Alors
$$
\log\left(\sum_{x\in E}p(x)e^{F(x)}\right)
=\sup_{q\in\mathcal P(E)}
\left\{\sum_xq(x)F(x)-D(q\|p)\right\}.
$$
Le maximiseur est la loi inclinée $q_F(x)=p(x)e^{F(x)}/Z$, où $Z=\sum_xp(x)e^{F(x)}$.
**Preuve.**

#### Preuve
Comme $p$ est strictement positive, $q_F$ aussi. Pour toute probabilité $q$, développons son entropie relative par rapport à $q_F$ :
$$
\begin{aligned}
D(q\|q_F)
&=\sum_xq(x)\log\frac{q(x)}{p(x)e^{F(x)}/Z}\\
&=D(q\|p)-\sum_xq(x)F(x)+\log Z.
\end{aligned}
$$
La non-négativité de l'entropie donne $\sum qF-D(q\|p)\le\log Z$. Pour $q=q_F$, l'entropie $D(q_F\|q_F)$ est nulle : la borne est atteinte, ce qui prouve l'identité. Le maximiseur est unique car l'entropie relative est nulle seulement lorsque ses deux arguments coïncident.
Cette formule permet de remplacer un logarithme d'espérance exponentielle par une optimisation sur des lois alternatives, compensée par un coût entropique. En grandes déviations, le choix de $q$ décrit une façon de rendre l'événement étudié plus probable; le coût $D(q\|p)$ mesure le prix de ce changement de loi.

### Preuve 28 — Deux inégalités faibles se chaînent en une seule

**Disponible à partir du :** 2026-11-30

**Source.** Gao, Roberts et Wang [9], théorème 2.2, première formule. Nous donnons la preuve directe de l'inégalité composée; la formule plus fine de l'article pour les conjuguées convexes n'est pas démontrée ici.

- [9] Mengxi Gao, Gareth O. Roberts et Andi Q. Wang, *Weak Poincaré Inequalities for Two-Component Deterministic-Scan Metropolis-within-Gibbs Samplers*, section 2 et théorèmes 2.1 et 2.2.

**Conventions.** Pour une probabilité $\pi$ et un noyau de Markov $P$, on note $Pf(x)=\int f(y)P(x,dy)$, $\pi(f)=\int f\,d\pi$ et $\langle f,g\rangle_\pi=\int fg\,d\pi$ pour des fonctions réelles. La notation $\Pi f=\pi(f)$ désigne le projecteur sur les constantes, et $L^2_0(\pi)$ l'espace des fonctions de moyenne nulle. Un noyau est réversible lorsque $\pi(dx)P(x,dy)=\pi(dy)P(y,dx)$.

**Énoncé.** Supposons que, pour toutes fonctions centrées bornées $f$ et pour tous $s_1,s_2>0$,
$$
\|f\|_2^2\le s_1\mathcal E_1(f)+\beta_1(s_1)\operatorname{osc}(f)^2,
\qquad
\mathcal E_1(f)\le s_2\mathcal E_2(f)+\beta_2(s_2)\operatorname{osc}(f)^2.
$$
Alors, pour tout $s>0$,
$$
\|f\|_2^2\le s\mathcal E_2(f)+\beta(s)\operatorname{osc}(f)^2,
\qquad
\beta(s)=\inf_{s_1s_2=s}\{\beta_1(s_1)+s_1\beta_2(s_2)\}.
$$
**Preuve.**

En effet, injecter la seconde inégalité dans la première donne immédiatement
$$
\|f\|_2^2\le s_1s_2\mathcal E_2(f)
+[\beta_1(s_1)+s_1\beta_2(s_2)]\operatorname{osc}(f)^2.
$$
On impose $s_1s_2=s$, puis on prend l'infimum sur les décompositions possibles de $s$. Si l'infimum n'est pas atteint, on prend une suite de décompositions dont les coûts convergent vers cet infimum : l'inégalité passe à la limite car le terme en énergie ne dépend plus de cette décomposition.
Cette opération est utile lorsqu'il est facile d'étudier une chaîne auxiliaire pour l'énergie $\mathcal E_1$ et de comparer cette énergie à celle, $\mathcal E_2$, de la chaîne réellement utilisée. Les deux erreurs ne s'additionnent pas simplement : la seconde est multipliée par le paramètre de la première étape, d'où l'optimisation.
