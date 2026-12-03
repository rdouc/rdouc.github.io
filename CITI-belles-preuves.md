## Some proofs from the CITI department

This selection was written with GitHub Copilot from the cited papers. The proofs and references should be verified. Each problem is an invitation to think independently before discovering its proof.

### Proof 1 — When does an additional nuisance parameter cost no information?

**Available from:** 2026-11-30

**Source.** S. Fortunati, J.-P. Delmas and E. Ollila, [*Nuisance parameters and elliptically symmetric distributions: a geometric approach to parametric and semiparametric efficiency*](https://arxiv.org/abs/2506.23213), Lemmas II.1 and II.2.

**Notation.** Let $H$ be the Hilbert space of centered real-valued functions in $L^2(P_0)$. Let $T_2,T_3$ be closed subspaces, with $T_2$ finite-dimensional, and let $s\in H^q$. Projections of vectors are taken componentwise. Write
$$
t=s-\Pi(s\mid T_2),\quad
\bar s=s-\Pi(s\mid T_2+T_3),\quad
I_2=E_0[tt^T],\quad I_{23}=E_0[\bar s\bar s^T].
$$
The sum $T_2+T_3$ is closed because $T_2$ is finite-dimensional.

**Statement.** Prove that $I_{23}=I_2$ if and only if every component of $t$ is orthogonal to $T_3$.

**Proof.**

Set $A=(T_2+T_3)\cap T_2^\perp$ and $B=T_2^\perp\cap T_3^\perp$. The sum $T_2+T_3=T_2\oplus A$ is orthogonal. Therefore, with $p=\Pi(t\mid A)$, we have $\bar s=t-p$ and $\bar s\perp p$ componentwise. Consequently
$$
I_2=I_{23}+E_0[pp^T].
$$
The last matrix vanishes exactly when $p=0$, since its trace is $\sum_j\|p_j\|_H^2$.

Now $T_2^\perp=A\oplus B$. Indeed, if $f\in T_2^\perp$, put $a=\Pi(f\mid T_2+T_3)$. Then $f-a\perp T_2+T_3$, so $f-a\in B$, and $a=f-(f-a)\in T_2^\perp$, so $a\in A$. The two spaces are orthogonal. As each $t_j$ belongs to $T_2^\perp$, its projection onto $A$ is zero exactly when $t_j\in B$, which is equivalent to $t_j\perp T_3$.

**Why this is a beautiful proof.** A statistical question about information loss becomes a Pythagorean identity in a Hilbert space. The additional nuisance parameter costs nothing exactly when the already-adjusted score is orthogonal to its tangent space.

### Proof 2 — An infinite-dimensional nuisance absorbed by scale

**Available from:** 2026-11-30

**Source.** Fortunati, Delmas and Ollila, [*Nuisance parameters and elliptically symmetric distributions*](https://arxiv.org/abs/2506.23213), Proposition IV.1.

**Notation and admitted results.** In the real elliptically symmetric model of the paper, write $\Sigma_0=s_0V$, with $m$-dimensional location $\mu$ and shape $V$. Let $Q$ be the squared radial variable and $u$ the independent uniform direction on $S^{m-1}$, so $E[u]=0$ and $E[uu^T]=I_m/m$. Assume the regularity and moment hypotheses of Proposition IV.1, including $E[Q]=m$, $E[Q^2]<\infty$ and finite $\alpha(\bar g_0)$.

We use the score formulas and projection identities from the paper. In particular, with $\psi(Q)=Q\bar\varphi_0(Q)$ and $M$ the shape-parameter matrix defined there,
$$
s_\mu=\sqrt Q\,\bar\varphi_0(Q)\Sigma_0^{-1/2}u,\quad
s_s=\frac{\psi(Q)-m}{2s_0},\quad
s_V=\frac12M(V^{-1/2}\otimes V^{-1/2})\operatorname{vec}(\psi(Q)uu^T-I_m).
$$
The unrestricted radial tangent space $T_{g^u}$ consists of centered square-integrable functions of $Q$, with projection given by conditional expectation. The scale tangent space is $T_s=\operatorname{span}\{s_s\}\subset T_{g^u}$. The paper gives
$$
\Pi(s_V\mid T_s)=\frac{M\operatorname{vec}(V^{-1})}{2m}(\psi(Q)-m).
$$
It also gives $T_{g^u}=T_{\bar g^c}\oplus\operatorname{span}\{Q-m\}$ and that the residual of $s_s$ after projection onto $T_{\bar g^c}$ is a nonzero multiple of $Q-m$.

**Statement.** Show that the efficient score for location and shape is the same when projecting out scale alone, the unrestricted radial nuisance alone, or scale together with the constrained radial nuisance. Hence the corresponding efficient information matrices coincide.

**Proof.**

By independence and $E[u]=0$, $E[s_\mu\mid Q]=0$. Thus $s_\mu$ is orthogonal to $T_{g^u}$ and also to $T_s$.

For the shape score, $E[uu^T\mid Q]=I_m/m$ gives
$$
E[s_V\mid Q]
=\frac12M(V^{-1/2}\otimes V^{-1/2})\operatorname{vec}(I_m)\frac{\psi(Q)-m}{m}
=\frac{M\operatorname{vec}(V^{-1})}{2m}(\psi(Q)-m).
$$
This is exactly $\Pi(s_V\mid T_s)$. Therefore the projections of the joint score onto $T_s$ and $T_{g^u}$ coincide.

The admitted decomposition and nonzero scale residual imply $T_s+T_{\bar g^c}=T_{g^u}$. Thus the third projection is the same as well. Subtracting these projections produces identical efficient scores, and taking their covariance matrices gives identical information matrices. In particular the location score remains $s_\mu$, while the shape score is
$$
\bar s_V=\frac12\psi(Q)M(V^{-1/2}\otimes V^{-1/2})
\operatorname{vec}(uu^T-I_m/m).
$$
The location and shape blocks are uncorrelated by the symmetry of $u$.

**Why this is a beautiful proof.** Two conditional expectations show that the effect of an infinite-dimensional radial nuisance is already captured by a single scale direction. The apparently surprising adaptivity result is therefore a geometric consequence of radial-angular independence.

### Proof 3 — The invariant distribution of an importance countdown chain

**Available from:** 2026-11-30

**Source.** C. Andral, R. Douc, H. Marival and C. P. Robert, [*The Importance Markov Chain*](https://arxiv.org/abs/2207.08271), Propositions 1 and 3.

**Notation.** Let $\pi\ll\tilde\pi$ be probability measures, $\kappa>0$, and $Q$ a Markov kernel invariant for $\tilde\pi$. Let $\tilde R(x,\cdot)$ be a probability on $\mathbb N_0$ with mean $\kappa\,d\pi/d\tilde\pi(x)$. Put $\rho(x)=\tilde R(x,\{1,2,\ldots\})$ and, where $\rho(x)>0$, $R(x,n)=\tilde R(x,n+1)/\rho(x)$; choose $R$ arbitrarily elsewhere.

Let $S$ be the rejection kernel obtained by following $Q$ until a state is accepted with probability $\rho$. Assume it is a Markov kernel on the relevant states. Define the extended kernel
$$
Ph(x,n)=\mathbf1_{\{n\ge1\}}h(x,n-1)
+\mathbf1_{\{n=0\}}\int S(x,dx')\sum_{j\ge0}R(x',j)h(x',j)
$$
and the measure
$$
\bar\pi(h)=\frac1\kappa\sum_{k\ge0}\int\tilde\pi(dx)\,
\rho(x)R(x,\{k,k+1,\ldots\})h(x,k).
$$

**Statement.** Prove that $\bar\pi P=\bar\pi$ and that the first marginal of $\bar\pi$ is $\pi$.

**Proof.**

First, $S$ satisfies $Sf=Q(\rho f)+Q((1-\rho)Sf)$ for nonnegative bounded $f$. Integrating against the invariant measure $\tilde\pi$ and subtracting the finite quantity $\tilde\pi(Sf)$ gives
$$
\int \tilde\pi(dx)\rho(x)Sf(x)=\int\tilde\pi(dx)\rho(x)f(x).
$$
Monotone convergence extends this identity to nonnegative $f$. Moreover, $\tilde\pi(\rho)>0$: otherwise the mean of $\tilde R$ would vanish almost everywhere, contradicting its integral $\kappa>0$.

Apply $P$ to nonnegative $h$. The countdown term at level $j$ contributes the tail $R(x,\{j+1,j+2,\ldots\})$. The renewal term, using the identity above, contributes $R(x,j)$. Their sum is $R(x,\{j,j+1,\ldots\})$, so $\bar\pi Ph=\bar\pi h$.

Finally, Tonelli's theorem gives, for measurable $A$,
$$
\bar\pi(A\times\mathbb N_0)
=\frac1\kappa\int_A\tilde\pi(dx)\sum_{n\ge1}n\tilde R(x,n)
=\pi(A).
$$
Taking $A$ to be the whole space also proves that $\bar\pi$ is a probability.

**Why this is a beautiful proof.** The invariant measure is a balance of countdown and renewal flows: a tail probability plus one point mass reconstructs the previous tail. The target marginal follows directly from the prescribed mean number of repetitions.

### Proof 4 — The smallest possible variance of an integer

**Available from:** 2026-11-30

**Source.** Andral, Douc, Marival and Robert, [*The Importance Markov Chain*](https://arxiv.org/abs/2207.08271), Section 4.6.1.

**Statement.** Let $N$ be an integer-valued square-integrable random variable with mean $\rho\ge0$. Put $a=\rho-\lfloor\rho\rfloor$. Prove that
$$
\operatorname{Var}(N)\ge a(1-a),
$$
and exhibit a distribution attaining the bound.

**Proof.**

Let $m=\lfloor\rho\rfloor$. Because $N$ is integer-valued, $(N-m)(N-m-1)\ge0$ almost surely. Taking expectations and using $E[N-m]=a$ yields
$$
E[(N-m)^2]\ge a.
$$
Therefore $\operatorname{Var}(N)=E[(N-m)^2]-a^2\ge a(1-a)$. Equality is attained by $N=m+B$ with $B$ Bernoulli of parameter $a$; this includes the integer case $a=0$.

**Why this is a beautiful proof.** An elementary fact about integers becomes a sharp variance bound after taking expectations. The optimal distribution places all its mass on the two integers surrounding the desired mean.

### Proof 5 — The variational gap vanishes with more importance samples

**Available from:** 2026-11-30

**Source.** B.-E. Chérief-Abdellatif, R. Douc, A. Doucet and H. Marival, [*On the asymptotics of importance weighted variational inference*](https://arxiv.org/abs/2501.08477), Lemmas 1 and 3.

**Notation and assumptions.** Let $X_i$ be i.i.d. under $P_\star$. For fixed $\theta_\star,\varphi$, let $r_x(z)=p_{\theta_\star}(z\mid x)/q_\varphi(z\mid x)>0$, and, conditionally on $X_i=x$, let $Z_i^\ell$ be i.i.d. from $q_\varphi(\cdot\mid x)$. Assume $E[r_x(Z)\mid x]=1$, $E_\star E[|\log r_X(Z)|\mid X]<\infty$, and $E_\star|\log p_{\theta_\star}(X)|<\infty$. Define
$$
D_n^k=-\frac1n\sum_{i=1}^n E\!\left[\log\left(\frac1k\sum_{\ell=1}^k r_{X_i}(Z_i^\ell)\right)\middle|X_i\right].
$$
The normalized importance-weighted objective equals $n^{-1}\sum_i\log p_{\theta_\star}(X_i)-D_n^k$.

**Statement.** Prove that $D_n^k\to0$ almost surely as $n\wedge k\to\infty$, and hence that the normalized objective converges to $E_\star[\log p_{\theta_\star}(X)]$.

**Proof.**

Jensen's inequality gives $D_n^k\ge0$. First, if $U_\ell>0$ are i.i.d. with $EU_1=1$ and $E|\log U_1|<\infty$, then
$$
A_m:=\frac1m\sum_{\ell=1}^m\log U_\ell
\le B_m:=\log\left(\frac1m\sum_{\ell=1}^m U_\ell\right)
\le C_m:=\frac1m\sum_{\ell=1}^m U_\ell-1.
$$
The strong law gives $B_m\to0$ almost surely. Both $A_m$ and $C_m$ converge in $L^1$, so $|A_m|+|C_m|$ is uniformly integrable. Since $|B_m|\le|A_m|+|C_m|$, it follows that $EB_m\to0$.

Fix $m$ and write $k=mb+s$, with $0\le s<m$. Concavity of $\log$ bounds the log of the $k$-sample average below by the weighted average of the logs of the $b$ block averages of size $m$ and the $s$ remaining individual terms. Taking conditional expectations and averaging over $i$ gives
$$
-D_n^k\ge\frac{mb}{k}\frac1n\sum_i E[\log A_{i,m}\mid X_i]
+\frac{s}{k}\frac1n\sum_i E[\log r_{X_i}(Z_i)\mid X_i],
$$
where $A_{i,m}$ is a size-$m$ average. The strong law applies to both sums; the second coefficient tends to zero and the first tends to one. Hence, on a common probability-one event for all integers $m$,
$$
\liminf_{n\wedge k\to\infty}(-D_n^k)\ge
c_m:=E_\star E[\log A_{1,m}\mid X_1].
$$
Conditionally on $X_1=x$, the preliminary result gives $E[\log A_{1,m}\mid x]\to0$. Its absolute value is bounded by $E[|\log r_x(Z)|\mid x]+2$, so dominated convergence gives $c_m\to0$. Thus $\limsup D_n^k\le0$, and the result follows. The log-likelihood average converges by the strong law.

**Why this is a beautiful proof.** Fixed-size blocks separate the two limits in $n$ and $k$, while concavity of the logarithm controls the gap without a Taylor expansion or high-order moments.

### Proof 6 — Strong consistency without uniform convergence of the variational objective

**Available from:** 2026-11-30

**Source.** Chérief-Abdellatif, Douc, Doucet and Marival, [*On the asymptotics of importance weighted variational inference*](https://arxiv.org/abs/2501.08477), Theorem 1.

**Notation and admitted result.** Let $\Theta,\Phi$ be compact, $X_i$ i.i.d. under $P_\star$, and $\mathcal L(\theta)=E_\star[\log p_\theta(X)]$ have a unique maximizer $\theta_\star$, with $\mathcal L(\theta_\star)$ finite. Assume $\theta\mapsto p_\theta(x)$ is upper semicontinuous almost surely, $E_\star[\sup_\Theta\log^+p_\theta(X)]<\infty$, and the measurability and integrability conditions of the paper. Let $\tilde L_n^k(\theta,\varphi)$ be the importance-weighted objective and $(\tilde\theta_n^k,\tilde\varphi_n^k)$ a maximizer.

We use the two facts established in the paper: for all $\theta,\varphi,k$,
$$
\frac1n\tilde L_n^k(\theta,\varphi)\le\frac1n\sum_i\log p_\theta(X_i),
$$
and for every fixed $\varphi$, $n^{-1}\tilde L_n^k(\theta_\star,\varphi)\to\mathcal L(\theta_\star)$ almost surely as $n\wedge k\to\infty$.

**Statement.** Prove that $\tilde\theta_n^k\to\theta_\star$ almost surely as $n\wedge k\to\infty$.

**Proof.**

Fix a neighborhood $W$ of $\theta_\star$. For every $\theta_0\in\Theta\setminus W$, upper semicontinuity and the integrable upper envelope imply that a sufficiently small neighborhood $B$ of $\theta_0$ satisfies
$$
E_\star\!\left[\sup_{\theta\in B\cap\Theta}\log p_\theta(X)\right]
<\mathcal L(\theta_\star).
$$
This also permits the expectation on the left to be $-\infty$. Compactness provides finitely many such neighborhoods covering $\Theta\setminus W$.

The strong law, applied to each local supremum, and the universal upper bound yield
$$
\limsup_{n\wedge k\to\infty}
\sup_{(\theta,\varphi)\in(\Theta\setminus W)\times\Phi}
\frac1n\tilde L_n^k(\theta,\varphi)<\mathcal L(\theta_\star)
\quad\text{almost surely}.
$$
For any fixed $\varphi$, the objective at $(\theta_\star,\varphi)$ tends to $\mathcal L(\theta_\star)$. Eventually it is therefore strictly larger than the supremum outside $W$. Every maximizer must then have $\tilde\theta_n^k\in W$. Apply this to a countable neighborhood basis at $\theta_\star$.

**Why this is a beautiful proof.** A universal upper bound and convergence at one reference point replace uniform convergence of the variational objective. Compactness then turns local separation into global consistency without controlling the variational parameter.

### Proof 7 — Monotone minimization of an alpha-divergence

**Available from:** 2026-11-30

**Source.** K. Daudel, R. Douc and F. Roueff, [*Monotonic Alpha-divergence Minimisation for Variational Inference*](https://arxiv.org/abs/2103.05684), Proposition 1, Theorem 1 and Corollary 1.

**Notation.** Let $k(\theta,\cdot)>0$ be probability densities with respect to a $\sigma$-finite measure $\nu$, and let $p\ge0$ satisfy $0<\int p\,d\nu<\infty$. For $0\le\alpha<1$, put
$$
\Psi_\alpha(q)=\int p\,f_\alpha(q/p)\,d\nu,\qquad
f_0(u)=-\log u,\quad f_\alpha(u)=\frac{u^\alpha-1}{\alpha(\alpha-1)}
\quad(0<\alpha<1),
$$
with the boundary conventions of the paper. Assume the displayed integrals are well-defined and the initial divergence is finite. Write $k_n=k(\theta_n,\cdot)$ and $\varphi_n=k_n^\alpha p^{1-\alpha}$.

**Statement.** Prove that, if $\int\varphi_n\log(k_{n+1}/k_n)\,d\nu\ge0$, then $\Psi_\alpha(k_{n+1})\le\Psi_\alpha(k_n)$. Show that the condition holds when $\theta_{n+1}$ maximizes
$$
\int(\varphi_n+b_n k_n)\log\frac{k(\theta,\cdot)}{k_n}\,d\nu,
\qquad b_n\ge0.
$$

**Proof.**

For $0<\alpha<1$ and $u>0$, $\log(u^\alpha)\le u^\alpha-1$. Dividing by $\alpha(\alpha-1)<0$ reverses the inequality:
$$
\frac{u^\alpha-1}{\alpha(\alpha-1)}
\le\frac{\log u}{\alpha-1}.
$$
With $u=k_{n+1}/k_n$, this gives
$$
\Psi_\alpha(k_{n+1})-\Psi_\alpha(k_n)
\le\frac1{\alpha-1}\int\varphi_n\log\frac{k_{n+1}}{k_n}\,d\nu.
$$
For $\alpha=0$ the same relation is an equality. Since $\alpha-1<0$, the proposed condition proves monotonicity.

The maximized expression is zero at $\theta_n$, so its value at $\theta_{n+1}$ is nonnegative. Meanwhile
$$
\int k_n\log\frac{k_{n+1}}{k_n}\,d\nu
=-D_{\mathrm{KL}}(k_n\|k_{n+1})\le0.
$$
As $b_n\ge0$, the $\varphi_n$ term must be nonnegative, giving the required condition.

**Why this is a beautiful proof.** A single logarithmic inequality turns an alpha-power objective into an EM-like surrogate. A nonpositive relative-entropy term can then be added to regularize the update without sacrificing monotonicity.

### Proof 8 — Separating mixture weights from component updates

**Available from:** 2026-11-30

**Source.** Daudel, Douc and Roueff, [*Monotonic Alpha-divergence Minimisation for Variational Inference*](https://arxiv.org/abs/2103.05684), Theorem 2.

**Notation and admitted result.** Under the assumptions and boundary conventions of Proof 7, let $q_n=\sum_{j=1}^J\lambda_{j,n}k_{j,n}$, with strictly positive weights summing to one and strictly positive component densities. Put
$$
\varphi_{j,n}=k_{j,n}(q_n/p)^{\alpha-1}.
$$
Assume the integrals below are well-defined and $\Psi_\alpha(q_n)<\infty$. We use the majorization from Proof 7:
$$
\Psi_\alpha(q_{n+1})-\Psi_\alpha(q_n)
\le\int\frac{q_n^\alpha p^{1-\alpha}}{\alpha-1}
\log\frac{q_{n+1}}{q_n}\,d\nu.
$$

**Statement.** Suppose
$$
\sum_j\lambda_{j,n}\int\frac{\varphi_{j,n}}{\alpha-1}
\log\frac{\lambda_{j,n+1}}{\lambda_{j,n}}\,d\nu\le0,
\qquad
\sum_j\lambda_{j,n}\int\frac{\varphi_{j,n}}{\alpha-1}
\log\frac{k_{j,n+1}}{k_{j,n}}\,d\nu\le0.
$$
Prove that $\Psi_\alpha(q_{n+1})\le\Psi_\alpha(q_n)$.

**Proof.**

For fixed $y$ with positive mixture density, define
$$
w_j=\frac{\lambda_{j,n}k_{j,n}}{q_n},\qquad
r_j=\frac{\lambda_{j,n+1}k_{j,n+1}}{\lambda_{j,n}k_{j,n}}.
$$
Then $\sum_jw_j=1$ and $q_{n+1}/q_n=\sum_jw_jr_j$. Since $u\mapsto\log u/(\alpha-1)$ is convex, Jensen's inequality gives
$$
\frac1{\alpha-1}\log\frac{q_{n+1}}{q_n}
\le\sum_jw_j\frac{\log r_j}{\alpha-1}.
$$
Multiply by $q_n^\alpha p^{1-\alpha}$ and integrate. The identity
$w_jq_n^\alpha p^{1-\alpha}=\lambda_{j,n}\varphi_{j,n}$
turns the upper bound into the sum of the two assumed nonpositive expressions, because $\log r_j$ splits into a weight ratio and a component ratio. The admitted majorization completes the proof.

**Why this is a beautiful proof.** A carefully chosen set of Jensen weights transforms the logarithm of a ratio of mixtures into separate terms for weights and component parameters. The two types of update can therefore be designed independently while preserving descent.

### Proof 9 — Kac's formula from accessibility

**Available from:** 2026-11-30

**Source.** R. Douc, A. Durmus, A. Enfroy and J. Olsson, [*Boost your favorite MCMC sampler using Kac's theorem: the Kick-Kac teleportation algorithm*](https://arxiv.org/abs/2201.05002), Lemma 2.2 and Theorem 2.1.

**Notation and admitted result.** Let $P$ be a Markov kernel on $(E,\mathcal E)$ with invariant probability $\pi$. Let $\sigma_C=\inf\{k\ge1:X_k\in C\}$ and suppose $P_x(\sigma_C<\infty)>0$ for $\pi$-almost every $x$. We use the standard invariant-event result cited in the paper: for a shift-invariant event $A$, $P_{X_0}(A)=\mathbf1_A$ almost surely under the stationary chain.

**Statement.** For every nonnegative measurable $f$, prove
$$
\pi(f)=\int_C\pi(dx)\,E_x\left[\sum_{k=0}^{\sigma_C-1}f(X_k)\right]
=\int_C\pi(dx)\,E_x\left[\sum_{k=1}^{\sigma_C}f(X_k)\right].
$$

**Proof.**

Put $A=\{\sigma_C<\infty\}$. The shifted event is contained in $A$. Stationarity makes their probabilities equal, so $A$ is shift-invariant modulo null sets. The admitted result and accessibility imply $P_\pi(A)=1$; hence $P_x(\sigma_C<\infty)=1$ for $\pi$-almost every $x$.

For bounded nonnegative $f$, partition according to the last visit to $C$ among times $1,\ldots,n$, or no visit. By stationarity and the Markov property,
$$
\pi(f)=\int_C\pi(dx)\,
E_x\left[\sum_{k=0}^{n-1}f(X_k)\mathbf1_{\{\sigma_C>k\}}\right]
+E_\pi[f(X_n)\mathbf1_{\{\sigma_C>n\}}].
$$
The final term tends to zero, while monotone convergence gives the first excursion formula. Truncating $f$ extends it to all nonnegative measurable functions.

Let $\pi_C^0$ and $\pi_C^1$ denote the two excursion measures. The Markov property gives $\pi_C^1=\pi_C^0P$: the event $\{\sigma_C>k\}$ depends on the path through time $k$. Since $\pi_C^0=\pi$ and $\pi P=\pi$, the second formula follows.

**Why this is a beautiful proof.** Stationarity and accessibility ensure almost-sure return without irreducibility. Decomposing by the last visit then reconstructs the invariant measure from complete excursions away from $C$.

### Proof 10 — Why Kick-Kac teleportation preserves the target

**Available from:** 2026-11-30

**Source.** Douc, Durmus, Enfroy and Olsson, [*Boost your favorite MCMC sampler using Kac's theorem*](https://arxiv.org/abs/2201.05002), Proposition 3.2.

**Notation and admitted result.** Let $P$ preserve $\pi$, and let $C$ be $\pi$-accessible with $\pi(C)>0$. Put $\pi_C=\pi(\cdot\cap C)/\pi(C)$ and let $Q$ be a Markov kernel on $C$ preserving $\pi_C$. Let $\sigma_C=\inf\{k\ge1:X_k\in C\}$ and define, on $E\times C$,
$$
Rh(y,z)=\int_{C^c}P(y,dy')h(y',z)+P(y,C)\int_CQ(z,dz')h(z',z'),
$$
$$
\check\pi(h)=\int_C\pi(dx)\,E_x\left[\sum_{k=0}^{\sigma_C-1}h(X_k,x)\right].
$$
We use Kac's formula and the almost-sure finiteness of $\sigma_C$ under $\pi$, established in Proof 9.

**Statement.** Prove that the first marginal of $\check\pi$ is $\pi$ and that $\check\pi R=\check\pi$.

**Proof.**

Kac's formula immediately identifies the first marginal and shows that $\check\pi$ is a probability. For nonnegative $h$, split $\check\pi Rh$ into the $C^c$ transition term and the teleportation term. By the Markov property and Tonelli, the former is
$$
\int_C\pi(dx)\,E_x\left[\sum_{k=1}^{\sigma_C-1}h(X_k,x)\right].
$$
For the latter, each excursion has exactly one return to $C$, so
$$
E_x\left[\sum_{k=0}^{\sigma_C-1}P(X_k,C)\right]=1
$$
for $\pi$-almost every $x\in C$. Its contribution is therefore
$$
\int_C\pi(dx)\int_CQ(x,dz)h(z,z)=\int_C\pi(dz)h(z,z),
$$
using invariance of $\pi_C$. This is precisely the missing $k=0$ term of $\check\pi(h)$, proving invariance.

**Why this is a beautiful proof.** The proof counts an excursion's internal transitions and its single return separately. Invariance of the distribution on $C$ makes teleportation supply exactly the missing starting point of the next excursion.

### Proof 11 — Polynomial meeting-time tails imply moments

**Available from:** 2026-11-30

**Source.** R. Douc, P. E. Jacob, A. Lee and D. Vats, [*Solving the Poisson equation using coupled Markov chains*](https://arxiv.org/abs/2206.05691), Proposition 8.

**Statement.** Let $\tau$ be a nonnegative integer-valued meeting time for coupled chains started at $(x,y)$, and let $\kappa>1$. Suppose that for some $s>\kappa$ and nonnegative $\tilde C$ with $\pi\otimes\pi(\tilde C)<\infty$,
$$
P_{x,y}(\tau>t)\le\tilde C(x,y)(t+1)^{-s}
$$
for all integers $t\ge0$ and $\pi\otimes\pi$-almost every $(x,y)$. Prove $E_{\pi\otimes\pi}[\tau^\kappa]<\infty$.

**Proof.**

Tonelli's theorem gives the tail integral identity
$$
E[\tau^\kappa]=\int_0^\infty\kappa u^{\kappa-1}P(\tau>u)\,du.
$$
Integrating the assumed bound over the initial distribution and splitting the integral into $[i,i+1)$ yields
$$
E[\tau^\kappa]\le
\kappa\,(\pi\otimes\pi)(\tilde C)\sum_{i\ge0}(i+1)^{\kappa-s-1}<\infty.
$$
The series converges because $s>\kappa$. Conversely, for integer $t$, Markov's inequality gives $P_{x,y}(\tau>t)\le E_{x,y}[\tau^\kappa](t+1)^{-\kappa}$ whenever the moment is finite.

**Why this is a beautiful proof.** The tail integral turns a probabilistic moment question into the convergence of a familiar power series. It makes the precise gap between the tail exponent and the moment order transparent.

### Proof 12 — A reflection coupling reduced to one autoregression

**Available from:** 2026-11-30

**Source.** Douc, Jacob, Lee and Vats, [*Solving the Poisson equation using coupled Markov chains*](https://arxiv.org/abs/2206.05691), Lemma D.38.

**Notation.** Consider two Gaussian AR(1) chains with coefficient $\phi\in(0,1)$ and innovation standard deviation $\sigma>0$, started at $x_0,y_0$. At each step, use the maximal reflection coupling: with means $x=\phi X_{n-1}$, $y=\phi Y_{n-1}$ and $W\sim N(0,1)$, the chains meet at $x+\sigma W$ with conditional probability $1\wedge[\varphi((x-y)/\sigma+W)/\varphi(W)]$; otherwise their values are $x+\sigma W$ and $y-\sigma W$. After meeting they stay together. Here $\varphi$ is the standard normal density.

**Statement.** With $\tau=\inf\{n\ge1:X_n=Y_n\}$, $D_0=(x_0-y_0)/(2\sigma)$, $D_n=\phi D_{n-1}+W_n$ and $G(a,b)=(1-e^{-2\phi ab})_+$, show that
$$
P_{x_0,y_0}(\tau>n)=E_{D_0}\left[\prod_{i=0}^{n-1}G(D_i,D_{i+1})\right].
$$

**Proof.**

Construct a reflected candidate $Y'$ using the same independent innovations as $X$, but with their signs reversed. Before the meeting, $Y=Y'$. Conditional on the innovations, use independent Bernoulli decisions for the meeting attempts. The scaled difference $D_n=(X_n-Y'_n)/(2\sigma)$ satisfies $D_n=\phi D_{n-1}+W_n$.

At step $n$, the ratio in the acceptance probability is
$$
\frac{\varphi(2\phi D_{n-1}+W_n)}{\varphi(W_n)}
=\exp\{-2\phi D_{n-1}D_n\}.
$$
Conditional on the innovations, the probability of no meeting through time $n$ is the product of the individual rejection probabilities $(1-e^{-2\phi D_{i-1}D_i})_+$. Taking expectations proves the formula.

**Why this is a beautiful proof.** Reflection makes the difference of two coupled chains evolve as a single AR(1) process. The Gaussian density ratio then collapses to a simple exponential involving two consecutive values of that process.

### Proof 13 — A local geometric rate without global contraction

**Available from:** 2026-11-30

**Source.** R. Douc and S. Le Corff, [*Asymptotic convergence of iterative optimization algorithms*](https://arxiv.org/abs/2302.12544), Theorem 1 and Proposition 2.

**Notation and assumptions.** Let $\Theta\subset\mathbb R^q$ be convex, and suppose $\theta_{n+1}\in\arg\min_{\theta'\in\Theta}Q_{\theta_n}(\theta')$ and $\theta_n\to\theta_\star\in\Theta$. Assume $Q$ is continuous and $\partial_2Q$ is continuously differentiable near $(\theta_\star,\theta_\star)$. Set
$$
A_\star=\partial_{22}Q_{\theta_\star}(\theta_\star),\qquad
B_\star=-\partial_{12}Q_{\theta_\star}(\theta_\star),\qquad
V=\operatorname{span}\{\theta-\theta':\theta,\theta'\in\Theta\}.
$$
Assume $V\ne\{0\}$, $B_\star$ is symmetric, and $v^TA_\star v>|v^TB_\star v|$ for all nonzero $v\in V$. Let
$$
\widehat\rho_\star=\sup_{v\in V\setminus\{0\}}\frac{|v^TB_\star v|}{v^TA_\star v}.
$$
We use continuity of matrix inverse square roots on positive definite matrices, the spectral theorem for symmetric matrices, and equivalence of norms in finite dimensions.

**Statement.** Prove that $\widehat\rho_\star<1$ and, for every $\rho\in(\widehat\rho_\star,1)$, $\|\theta_n-\theta_\star\|_2=o(\rho^n)$.

**Proof.**

The quotient is continuous on the unit sphere of $V$ and strictly less than one there, so compactness gives $\widehat\rho_\star<1$. Continuity of $Q$ and convergence of the iterates show that $\theta_\star$ locally minimizes $Q_{\theta_\star}$ over $\Theta$.

Put $\Delta_n=\theta_n-\theta_\star$. Convexity supplies first-order variational inequalities at $\theta_{n+1}$ and $\theta_\star$. Choosing the other point as the comparison in each and subtracting gives
$$
\langle\partial_2Q_{\theta_n}(\theta_{n+1})-\partial_2Q_{\theta_n}(\theta_\star),\Delta_{n+1}\rangle
\le
\langle\partial_2Q_{\theta_\star}(\theta_\star)-\partial_2Q_{\theta_n}(\theta_\star),\Delta_{n+1}\rangle.
$$
Integral Taylor formulas write these differences as $A_n\Delta_{n+1}$ and $B_n\Delta_n$, with $A_n\to A_\star$ and $B_n\to B_\star$. Choose an orthonormal basis of $V$ and write tildes for the corresponding restricted matrices and coordinates. For large $n$, $\tilde A_n$ is positive definite, and
$$
\tilde\Delta_{n+1}^T\tilde A_n\tilde\Delta_{n+1}
\le\tilde\Delta_{n+1}^T\tilde B_n\tilde\Delta_n.
$$
By Cauchy–Schwarz in the $\tilde A_n$ norm,
$$
\|\tilde\Delta_{n+1}\|_{\tilde A_n}
\le\|\tilde A_n^{-1/2}\tilde B_n\tilde A_n^{-1/2}\|_{\rm op}
\|\tilde\Delta_n\|_{\tilde A_n}.
$$
The operator norm tends to $\widehat\rho_\star$ by the spectral theorem. The norms induced by $\tilde A_n$ converge uniformly to the fixed $\tilde A_\star$ norm. Hence, for any $\rho'\in(\widehat\rho_\star,1)$, the fixed norm contracts by a factor at most $\rho'$ eventually. Iteration gives $O((\rho')^n)$; choosing $\rho'<\rho$ proves the stated little-$o$ bound.

**Why this is a beautiful proof.** Subtracting two variational inequalities reveals a local contraction even when the algorithm is constrained and no global contraction is available. The rate is encoded by a generalized Rayleigh quotient on the feasible directions.

### Proof 14 — A lower bound on the asymptotic convergence rate

**Available from:** 2026-11-30

**Source.** Douc and Le Corff, [*Asymptotic convergence of iterative optimization algorithms*](https://arxiv.org/abs/2302.12544), Theorem 2.

**Notation and admitted results.** Use the assumptions and notation of Proof 13. Assume additionally that $\theta_\star\in\operatorname{ri}(\Theta)$ and that the sequence is not eventually equal to $\theta_\star$. Put
$$
\check\rho_\star=\inf_{v\in V\setminus\{0\}}\frac{|v^TB_\star v|}{v^TA_\star v}.
$$
We use the integral linearization and convergence $A_n\to A_\star$, $B_n\to B_\star$ from Proof 13, together with continuity of matrix inversion and equivalence of the induced norms.

**Statement.** Prove that $\check\rho_\star\in[0,1)$ and
$$
\liminf_{n\to\infty}\frac1n\log\|\theta_n-\theta_\star\|_2
\ge\log\check\rho_\star,
$$
with $\log0=-\infty$.

**Proof.**

We have $0\le\check\rho_\star\le\widehat\rho_\star<1$. The lower bound is trivial if $\check\rho_\star=0$. Otherwise, symmetry and the strict positivity of the quotient imply that $\tilde B_\star$ is definite and invertible on $V$.

Because $\theta_\star$ lies in the relative interior and $\theta_{n+1}\to\theta_\star$, both points are eventually in the relative interior. Their first-order conditions are equalities in every direction of $V$. The linearization from Proof 13 therefore yields
$$
\tilde A_n\tilde\Delta_{n+1}=\tilde B_n\tilde\Delta_n.
$$
For large $n$, let $T_n=\tilde A_n^{-1/2}\tilde B_n\tilde A_n^{-1/2}$. The equality implies
$$
\|\tilde\Delta_n\|_{\tilde A_n}
\le\|T_n^{-1}\|_{\rm op}\|\tilde\Delta_{n+1}\|_{\tilde A_n}.
$$
The symmetric limit $T_\star$ is definite, and its smallest absolute eigenvalue is $\check\rho_\star$. Thus $\|T_n^{-1}\|_{\rm op}\to1/\check\rho_\star$. Changing to the fixed $\tilde A_\star$ norm, for any $0<r<\check\rho_\star$ and all sufficiently large $n$,
$$
\|\tilde\Delta_{n+1}\|_{\tilde A_\star}\ge r\|\tilde\Delta_n\|_{\tilde A_\star}.
$$
The sequence is not eventually stationary, so a sufficiently late $\tilde\Delta_{n_0}$ is nonzero. Iteration gives $\|\tilde\Delta_n\|_{\tilde A_\star}\ge c r^n$ for some $c>0$. Take logarithms, divide by $n$, use equivalence of norms, and let $r\uparrow\check\rho_\star$.

**Why this is a beautiful proof.** Relative interior turns the previous variational inequality into an exact linear relation. Inverting that relation gives a lower rate bound, complementing the upper bound through the smallest generalized Rayleigh quotient.

### Proof 15 — A stationary finite-memory method is cyclic if its first memory block repeats

**Available from:** 2026-12-01

**Source.** Goujaud, Dieuleveut, Taylor, [*Counter-examples in first-order optimization: a constructive approach*](https://arxiv.org/abs/2303.10503), Proposition 3.1.

**Assumptions.** A stationary first-order method of memory $\ell$ generates its iterates by
$$
x_t=A\big((x_{t-s},\mathcal O(f)(x_{t-s}))_{s=1}^{\ell}\big),\qquad t\ge\ell,
$$
where the oracle is deterministic and $A$ does not depend on $t$.

**Statement.** If, for some $K\ge2$, $x_t=x_{t+K}$ for $0\le t<\ell$, then $x_t=x_{t+K}$ for every $t\ge0$. The converse is immediate.

**Proof.** Set $\tilde x_t=x_{t+K}$. For every $t\ge\ell$, stationarity and determinism imply
$$
\tilde x_t
=A\big((x_{t+K-s},\mathcal O(f)(x_{t+K-s}))_{s=1}^{\ell}\big)
=A\big((\tilde x_{t-s},\mathcal O(f)(\tilde x_{t-s}))_{s=1}^{\ell}\big).
$$
Thus $x$ and $\tilde x$ obey the same recurrence. They agree for $0\le t<\ell$ by assumption. Strong induction now gives $\tilde x_t=x_t$: if they agree at every earlier index, their $\ell$ inputs to the same map $A$ agree at index $t$. Hence $x_{t+K}=x_t$ for all $t$. $\square$

**Why this is a beautiful proof.** An infinite periodicity condition reduces to just $\ell$ equalities. The whole argument is the uniqueness principle for a deterministic finite-memory recurrence; stationarity is precisely what lets the shifted sequence obey that same recurrence.

### Proof 16 — A zero infimum yields a cycle (with a nontriviality caveat)

**Available from:** 2026-12-01

**Source.** Goujaud, Dieuleveut and Taylor, [*Counter-examples in first-order optimization: a constructive approach*](https://arxiv.org/abs/2303.10503), Theorem 3.3.

**Framework.** The paper reformulates its problem as minimizing $\langle u,v_{\rm obj}\rangle$ over a closed convex cone $C$ (the positive-semidefinite Gram matrices), subject to homogeneous inequalities $\langle u,v_i\rangle\ge0$ and an affine normalization $\langle u,v_{\rm aff}\rangle\ge1$. The equivalence with the original problem is admitted. The objective is nonnegative and represents a sum of squared cycle gaps.

**Statement.** If the infimum is zero, a feasible cycle exists. The following compactness argument proves existence of a nonzero homogeneous feasible limit with zero objective; by itself it does not establish that the resulting cycle is nontrivial.

**Proof.** Choose admissible $u_i$ with $\langle u_i,v_{\rm obj}\rangle\to0$. The normalization implies $u_i\ne0$ and, by Cauchy–Schwarz, $\|u_i\|\ge1/\|v_{\rm aff}\|$. Normalize $s_i=u_i/\|u_i\|$. Since $C$ is a cone, $s_i\in C$, and all homogeneous inequalities remain true. Moreover,
$$
0\le\langle s_i,v_{\rm obj}\rangle
=\frac{\langle u_i,v_{\rm obj}\rangle}{\|u_i\|}
\le \|v_{\rm aff}\|\langle u_i,v_{\rm obj}\rangle\longrightarrow0.
$$
The unit sphere is compact in finite dimension. A subsequence converges to $s$ with $\|s\|=1$. Closedness of $C$ and of the half-spaces preserves the homogeneous constraints, while continuity gives $\langle s,v_{\rm obj}\rangle=0$. Thus $s$ is nonzero and has zero cycle objective. The objective forces the first $\ell$ gaps to vanish, and Proof 15 propagates those equalities to a cycle.

**Caveat.** The affine normalization is lost upon normalizing. A nonzero Gram matrix need not, without further argument, imply $\|x_1-x_0\|\ne0$. Thus the source's additional assertion that this is a nontrivial cycle is not justified by this compactness argument alone; the nontriviality step remains open here.

**Why this is a beautiful proof.** Normalization turns a possibly unattained infimum into a compactness argument, linking an SDP value of zero to an exact zero-objective limit. The caveat is instructive too: compactness gives a nonzero vector, but the intended geometric nontriviality requires a separate normalization argument.

### Proof 17 — Minimal memory for current-sum recurrences

**Available from:** 2026-12-01

**Source.** Vernimmen, Glineur, Goujaud and Taylor, *Limited-Memory First-Order Methods: Identification, Reconstruction, H-Duality and Application to Optimized Methods*, Theorem 2.5(ii). The construction is also given in Algorithm 1. The theorem is attributed to Woerdeman.

**Setup.** Let $H\in\mathbb R^{N\times N}$ be lower triangular. A current-sum implementation with $r$ stored vectors has
$$
S_{k+1}=S_k+u_kb_k^\top,\quad S_0=0,\qquad
x_{k+1}=x_k-\frac1{\bar L}(S_kc_k+d_ku_k).
$$
Expanding $S_k$ gives $H_{k,i}=c_k^\top b_i$ for $i<k$; the diagonal is unrestricted because $d_k=H_{k,k}$. Let $K_k=H_{k:N-1,\,0:k-1}$ and let $K_k^-$ omit its last column.

**Statement.** Then
$$
r_{\rm sum}(H)=\sum_{k=1}^{N-1}\big(\operatorname{rank}K_k-\operatorname{rank}K_k^-\big).
$$
Each summand is zero or one; it is one exactly when the tail of column $i=k-1$ is not in the span of earlier column tails. Call such a column new, and let their number be $n$.

**Proof.**

**Upper bound.** Construct a matrix $C$ with one row per new column, processing columns $i=0,\ldots,N-2$. Maintain vectors $b_j$ so that
$$
C_{:,\,j+1:N-1}^{\top}b_j=H_{j+1:N-1,\,j}.
\tag{*}
$$
If column $i$ is not new, express its tail as $\sum_{j<i}\omega_jH_{i+1:N-1,j}$ and set $b_i=\sum_{j<i}\omega_jb_j$; restricting (*) to the relevant rows proves the invariant. If it is new, append to $C$ the row $(0,\ldots,0,H_{i+1,i},\ldots,H_{N-1,i})$, extend earlier $b_j$ by zero, and set $b_i$ to the new coordinate vector. This establishes (*) for column $i$ without altering it for previous columns. At the end take $c_k=C_{:,k}$ and $d_k=H_{k,k}$. This realizes $H$ with $n$ stored vectors.

**Lower bound.** In any $r$-vector realization, set $C_k=[c_k\ \cdots\ c_{N-1}]$. Then $K_k=C_k^\top[b_0\ \cdots\ b_{k-1}]$ and $K_k^-=C_k^\top[b_0\ \cdots\ b_{k-2}]$. A rank increase therefore requires $b_{k-1}$ to increase the span of the stored vectors. This can happen at most $r$ times in $\mathbb R^r$, so $n\le r$. The two bounds prove the formula. $\square$

**Why this is a beautiful proof.** A global minimum-memory problem becomes a greedy, column-by-column construction. The same invariant gives an optimal implementation, while a simple dimension count proves that no smaller one can exist.

### Proof 18 — H-duality preserves recurrence memory

**Available from:** 2026-12-01

**Source.** Vernimmen, Glineur, Goujaud and Taylor, *Limited-Memory First-Order Methods: Identification, Reconstruction, H-Duality and Application to Optimized Methods*, Proposition 2.4.

**Setup.** A general $r$-memory recurrence has $S_{k+1}=S_kA_k+u_kb_k^\top$ and update $x_{k+1}=x_k-\bar L^{-1}(S_kc_k+d_ku_k)$. Expanding gives
$$
H_{k,i}=b_i^\top A_{i+1}\cdots A_{k-1}c_k\quad(i<k),\qquad H_{k,k}=d_k.
\tag{5}
$$
The empty product is the identity. Define the anti-transpose by $H^A_{k,i}=H_{N-1-i,N-1-k}$.

**Statement.** If $H$ has a realization with $r$ stored vectors, then so does $H^A$. Consequently $r(H^A)=r(H)$; current-sum memory is also preserved.

**Proof.** Given a realization of $H$, define
$$
\tilde A_k=A_{N-1-k}^{\top},\quad
\tilde b_k=c_{N-1-k},\quad
\tilde c_k=b_{N-1-k},\quad
\tilde d_k=d_{N-1-k}.
$$
The resulting recurrence has the same memory size. By (5), its coefficient for $i<k$ is
$$
\tilde H_{k,i}
=c_{N-1-i}^{\top}A_{N-2-i}^{\top}\cdots A_{N-k}^{\top}b_{N-1-k}
=b_{N-1-k}^{\top}A_{N-k}\cdots A_{N-2-i}c_{N-1-i}
=H^A_{k,i}.
$$
The middle equality transposes a scalar; the last is (5) with reversed indices. The diagonal also matches, so $H^A$ has an $r$-memory realization. Applying the same argument to $(H^A)^A=H$ gives $r(H^A)=r(H)$. If $A_k=I$, the transformed recurrence also has identity state transitions, proving $r_{\rm sum}(H^A)=r_{\rm sum}(H)$. $\square$

**Why this is a beautiful proof.** The H-dual is the same state-space system read backwards: storage and readout exchange, and the transition matrices are transposed and reversed. The inverse inequality follows immediately from the involution $(H^A)^A=H$.

### Proof 19 — Gradient contraction in one dimension without a 2-cycle

**Available from:** 2026-12-01

**Source.** Meng, Goujaud, Orvieto and De Sa, [*Gradient Descent on Logistic Regression: Do Large Step-Sizes Work with Data on the Sphere?*](https://arxiv.org/abs/2507.11228), Appendix D, Proposition 3 and Corollary 1.

**Assumptions.** Let $g:\mathbb R\to\mathbb R$ be $C^1$, strictly increasing, with unique zero $x^*$ and $g'(x^*)>0$. Its range is an open interval containing zero. Suppose, for some $\Lambda>0$,
$$
g^{-1}(q)-g^{-1}(-q)\ge\frac{2q}{\Lambda}
\quad\text{whenever }\pm q\in\operatorname{Range}(g),
\tag{H}
$$
and take $0<\eta<2/\Lambda$. Set $F(x)=x-\eta g(x)$.

**Statement.** For $x\ne x^*$, $|g(F(x))|<|g(x)|$. The decrease is uniform on every compact set, and along any orbit $|g(x_t)|\le\rho^t|g(x_0)|$ for some $\rho<1$. If additionally $g'>0$ everywhere and $(g^{-1})'$ is convex, the conclusion holds whenever $0<\eta<2/g'(x^*)$.

**Proof.** Suppose $x>x^*$ and $q=g(x)>0$. Since $F(x)<x$, strict monotonicity gives $g(F(x))<q$. To bound it below by $-q$, there is nothing to prove if $F(x)\ge x^*$. If $F(x)<x^*$ but $-q$ is outside the range, the range interval containing zero implies $g(F(x))>-q$. Otherwise put $x_-=g^{-1}(-q)$. By (H),
$$
x-x_-\ge2q/\Lambda>\eta q,
$$
so $F(x)=x-\eta q>x_-$ and again $g(F(x))>-q$. The case $x<x^*$ follows symmetrically. This proves strict contraction of $|g|$.

For $x\ne x^*$ let $R(x)=|g(F(x))|/|g(x)|$. Taylor expansion at $x^*$ gives $R(x)\to|1-\eta g'(x^*)|$. Taking $q\downarrow0$ in (H) yields $g'(x^*)\le\Lambda$, so this limit is strictly below one. Extend $R$ continuously at $x^*$; its maximum on a compact set is some $\rho_I<1$. Finally, the strict decrease keeps the orbit in the compact interval between $x_0$ and the points at distance $\eta|g(x_0)|$ from $x^*$. Applying the compact bound there at every step proves geometric decay.

If additionally $g'>0$ everywhere and $\phi=(g^{-1})'$ is convex, Jensen gives
$$
g^{-1}(q)-g^{-1}(-q)=\int_{-q}^{q}\phi(s)\,ds
\ge2q\phi(0)=\frac{2q}{g'(x^*)}.
$$
Thus (H) holds with $\Lambda=g'(x^*)$, proving the stated criterion. $\square$

**Why this is a beautiful proof.** The absence of a two-cycle is a geometric barrier: one step cannot cross past the point with the opposite gradient of equal magnitude. Convexity of the inverse derivative supplies exactly the step-size threshold, without requiring the iterates themselves to contract monotonically.

### Proof 20 — Global convergence on the one-dimensional sphere

**Available from:** 2026-12-01

**Source.** Meng, Goujaud, Orvieto and De Sa, [*Gradient Descent on Logistic Regression: Do Large Step-Sizes Work with Data on the Sphere?*](https://arxiv.org/abs/2507.11228), Theorem 5 implying Theorem 1.

**Assumptions.** Let $d=1$, all data satisfy $|x_i|=1$, and the logistic-regression problem be nonseparable. After absorbing labels, suppose there are $m,n\ge1$ observations of signs $+1,-1$. Put $N=m+n$, $p=m/N$, $\sigma(w)=(1+e^{-w})^{-1}$ and use step size $\eta=\gamma/\lambda^*$ with $0<\gamma<2$, where $\lambda^*=L''(w^*)$.

**Statement.** Gradient descent converges globally to $w^*$, with geometric decay of $|L'(w_t)|$.

**Proof.** The loss derivative simplifies to
$$
L'(w)=\frac1N[-m(1-\sigma(w))+n\sigma(w)]=\sigma(w)-p=:g(w).
$$
This is strictly increasing, has range $(-p,1-p)$ and unique zero $w^*=\sigma^{-1}(p)$. Its derivative at the zero is $\lambda^*=p(1-p)$, so the step satisfies $0<\eta<2/g'(w^*)$. For $s\in(-p,1-p)$,
$$
g^{-1}(s)=\log\frac{p+s}{1-p-s},\qquad
\phi(s)=(g^{-1})'(s)=\frac1{p+s}+\frac1{1-p-s}.
$$
Both denominators are positive and $\phi''(s)=2/(p+s)^3+2/(1-p-s)^3>0$. The criterion in Proof 19 applies: $|g(w_t)|$ decays geometrically to zero. Continuity of $g^{-1}$ then gives $w_t=g^{-1}(g(w_t))\to g^{-1}(0)=w^*$. $\square$

**Why this is a beautiful proof.** A global convergence theorem all the way up to the local stability threshold reduces to explicit convexity of a one-dimensional inverse derivative. Working with the gradient, rather than the possibly oscillating iterates, exposes the contraction.

### Proof 21 — Propagating an activation approximation through a network

**Available from:** 2026-12-01

**Source.** Ferbach, Goujaud, Gidel and Dieuleveut, [*Proving Linear Mode Connectivity of Neural Networks via Optimal Transport*](https://arxiv.org/abs/2310.19103), Lemma 4.1.

**Assumptions.** Suppose at layer $\ell$ there is an activation $\bar\phi^\ell$ constant on blocks of an equal-size partition, with
$$
\mathbb E\|\bar\phi^\ell\|^2\le\bar E_\ell m_\ell,\qquad
\mathbb E\|\phi_A^\ell-\bar\phi^\ell\|^2,\quad
\mathbb E\|\tilde\phi_B^\ell-\bar\phi^\ell\|^2,\quad
\mathbb E\|\phi_{M_t}^\ell-\bar\phi^\ell\|^2\le E_\ell m_\ell.
$$
Assume the empirical row measures can be coupled in squared Wasserstein distance at expected cost at most $C_1$, the random weight matrices satisfy $\mathbb E\|WX\|^2\le C_2(m_{\ell+1}/m_\ell)\|X\|^2$, and $\sigma$ is 1-Lipschitz with $\sigma(0)=0$.

**Statement.** The same approximation property holds at the next layer with
$$
\bar E_{\ell+1}=C_2\bar E_\ell,\qquad
E_{\ell+1}=2C_2E_\ell+2C_1\tilde m_\ell\bar E_\ell.
$$

**Proof.** For empirical measures with equal weights, optimal transport can be realized by a permutation: a linear cost over the Birkhoff polytope attains its minimum at a permutation matrix. Repeat each of the $\tilde m_{\ell+1}$ target rows equally often to lift the coupling to a matrix $W_{\tilde m}$ with repeated rows. The expected squared Frobenius discrepancy from each network's block-summed weights is at most $C_1m_{\ell+1}$. The repeated rows define the next partition. Set $\bar\phi^{\ell+1}=\sigma(W_{\tilde m}\bar\phi^\ell)$; it is constant on the new blocks.

Since $|\sigma(u)|\le|u|$, the weight-moment bound gives $\mathbb E\|\bar\phi^{\ell+1}\|^2\le C_2\bar E_\ell m_{\ell+1}$. For network $A$, Lipschitzness and $(a+b)^2\le2a^2+2b^2$ yield
$$
\|\phi_A^{\ell+1}-\bar\phi^{\ell+1}\|^2
\le2\|W_A(\phi_A^\ell-\bar\phi^\ell)\|^2
+2\|(W_A-W_{\tilde m})\bar\phi^\ell\|^2.
$$
The first expected term is at most $2C_2E_\ell m_{\ell+1}$. As $\bar\phi^\ell$ is block-constant, write its block values as $\phi'$, so $\|\phi'\|^2=(\tilde m_\ell/m_\ell)\|\bar\phi^\ell\|^2$. The second expected term is bounded by the squared Frobenius discrepancy times $\|\phi'\|^2$, hence by $2C_1\tilde m_\ell\bar E_\ell m_{\ell+1}$. The same estimate holds for the permuted network. For the interpolated network use convexity of squared norm:
$$
\|W_{M_t}\phi_{M_t}^\ell-W_{\tilde m}\bar\phi^\ell\|^2
\le t\|W_A\phi_{M_t}^\ell-W_{\tilde m}\bar\phi^\ell\|^2
+(1-t)\|\tilde W_B\phi_{M_t}^\ell-W_{\tilde m}\bar\phi^\ell\|^2.
$$
The same bounds apply uniformly in $t$, proving the recurrence. $\square$

**Caveats.** The source leaves implicit the lift from block-summed weights to $W_{\tilde m}$ outside the Gaussian case, independence needed when factoring expectations across layers, and divisibility of block sizes. These are assumptions behind the reconstruction above.

**Why this is a beautiful proof.** A common, lower-width “ghost” network mediates between two large networks. Optimal transport aligns its rows, and a simple Lipschitz estimate propagates the approximation layer by layer; convexity handles every point on the interpolating path.

### Proof 22 — A loss barrier along the linear path between networks

**Available from:** 2026-12-01

**Source.** Ferbach, Goujaud, Gidel and Dieuleveut, [*Proving Linear Mode Connectivity of Neural Networks via Optimal Transport*](https://arxiv.org/abs/2310.19103), Theorem 5.2, proof in Appendix B.8.

**Assumptions.** Use the activation approximation from the preceding result at the last hidden layer, with $\bar E_L=1$ and $E_L=\varepsilon^2$. Assume the last layer is linear, its weight moment bound has $C_2=1$, and the loss is convex and 1-Lipschitz in its prediction. The cited approximation lemma and Gaussian initialization estimates are admitted.

**Statement.** For each fixed $t\in[0,1]$, with probability at least $1-\delta_Q$ over networks $A,B$,
$$
\mathbb E_P L(\hat f_{M_t}(x),y)
\le t\,\mathbb E_PL(\hat f_A(x),y)
+(1-t)\,\mathbb E_PL(\hat f_B(x),y)
+\frac{2\varepsilon\sqrt{m_{L+1}}}{\delta_Q}.
$$
This reconstruction gives constant $2$; the source's displayed constants are ambiguous. The probability assertion is for each fixed $t$, not simultaneously for all $t$.

**Proof.** Permuting hidden units leaves $B$'s function unchanged. Let $\Delta_t=f_{M_t}-tf_A-(1-t)f_B$. Linearity of the last layer gives
$$
\Delta_t=tW_A^{L+1}(\phi_{M_t}^L-\phi_A^L)
+(1-t)\tilde W_B^{L+1}(\phi_{M_t}^L-\tilde\phi_B^L).
$$
Convexity of squared norm, the weight moment bound, and the common activation approximation imply
$$
\mathbb E\|\Delta_t\|^2\le4\varepsilon^2m_{L+1},
\qquad \mathbb E\|\Delta_t\|\le2\varepsilon\sqrt{m_{L+1}}.
$$
For $Z_t(A,B)=\mathbb E_{x\sim P}\|\Delta_t\|$, Markov's inequality gives $Z_t\le2\varepsilon\sqrt{m_{L+1}}/\delta_Q$ except on an event of probability at most $\delta_Q$. Finally, Lipschitzness and convexity of the loss yield
$$
L(f_{M_t},y)\le L(tf_A+(1-t)f_B,y)+\|\Delta_t\|
\le tL(f_A,y)+(1-t)L(f_B,y)+\|\Delta_t\|.
$$
Taking expectations proves the claim. $\square$

**Why this is a beautiful proof.** Once hidden activations are aligned, the output error is controlled by a second-moment estimate and the last layer's linearity. Convexity and Lipschitzness of the loss then turn this small prediction error directly into a loss barrier bound.

### Proof 23 — The generic dual certificate for first-order optimization

**Available from:** 2026-12-01

**Source.** Goujaud, Dieuleveut and Taylor, [*On Fundamental Proof Structures in First-Order Optimization*](https://arxiv.org/abs/2310.02015), Section 4.1.

**Setup.** In a Gram-matrix formulation, let a vector $F$ and a matrix $G\succeq0$ satisfy the initial bound $\langle F,v_I\rangle+\langle G,M_I\rangle\le R^2$, class inequalities $\langle F,v_F^{(k)}\rangle+\langle G,M_F^{(k)}\rangle\le0$, and algorithm equalities $\langle F,v_A^{(l)}\rangle+\langle G,M_A^{(l)}\rangle=0$. Suppose $\tau\ge0$, $\lambda_F^{(k)}\ge0$, and
$$
v_P-\tau v_I-\sum_k\lambda_F^{(k)}v_F^{(k)}-\sum_l\lambda_A^{(l)}v_A^{(l)}=0,
$$
$$
N:=M_P-\tau M_I-\sum_k\lambda_F^{(k)}M_F^{(k)}
-\sum_l\lambda_A^{(l)}M_A^{(l)}\preceq0.
$$
The multipliers for equality constraints may have either sign.

**Statement.** Under these conditions, the performance $\langle F,v_P\rangle+\langle G,M_P\rangle$ is at most $\tau R^2$.

**Proof.** Subtract $\tau$ times the initial expression and the indicated multiplier-weighted constraints from the performance expression. The vector part vanishes, leaving
$$
\Delta=\langle G,N\rangle
=\operatorname{tr}(G^{1/2}NG^{1/2})\le0,
$$
since congruence preserves negative semidefiniteness. Recover performance by adding back the subtracted terms. The initial contribution is at most $\tau R^2$, each class contribution is nonpositive, and each algorithm contribution is zero. Therefore performance is at most $\tau R^2$. $\square$

**Why this is a beautiful proof.** Weak duality becomes a proof recipe: take a nonnegative combination of available inequalities and leave a negative-semidefinite Gram residual. The multipliers make explicit which assumptions the convergence argument actually needs.

### Proof 24 — Exact line search for strongly convex smooth functions

**Available from:** 2026-12-01

**Source.** Goujaud, Dieuleveut and Taylor, [*On Fundamental Proof Structures in First-Order Optimization*](https://arxiv.org/abs/2310.02015), Section 5; result attributed to De Klerk, Glineur and Taylor, Theorem 1.2.

**Assumptions.** Let $0<\mu<L$ and $f\in\mathcal F_{\mu,L}$. Set $x_1=\arg\min_{x\in x_0+\mathbb R\nabla f(x_0)}f(x)$ and $\tau=((L-\mu)/(L+\mu))^2$. The case $\mu=L$ is immediate. We use the necessary smooth/strongly-convex interpolation inequalities of Taylor, Hendrickx and Glineur.

**Statement.** Then
$$
f(x_1)-f_\star\le\tau(f(x_0)-f_\star).
$$

**Proof.** Write $s=L+\mu$, $d=L-\mu$, $a=\mu L/(2d)$, $f_i=f(x_i)$, $g_i=\nabla f(x_i)$, and $g_\star=0$. The interpolation inequalities are
$$
C_{ij}:=f_j-f_i+\langle g_j,x_i-x_j\rangle
+\Phi(x_i-x_j,g_i-g_j)\le0,
\quad
\Phi(u,h)=\frac{\|h\|^2}{2L}+a\|u-h/L\|^2.
$$
Exact line-search optimality gives $\langle g_1,g_0\rangle=0$ and $\langle g_1,x_1-x_0\rangle=0$. Take
$$
S=\lambda_1C_{\star0}+\lambda_2C_{\star1}+\lambda_3C_{01}
+\frac2s\langle g_1,g_0\rangle+\langle g_1,x_1-x_0\rangle,
$$
where $\lambda_1=2\mu d/s^2$, $\lambda_2=2\mu/s$, $\lambda_3=d/s$. Then $S\le0$. Collecting function values gives
$$
S=(f_1-f_\star)-\tau(f_0-f_\star)+Q,
$$
where, after translating $x_\star=0$, expansion of $\Phi$ and completion of squares yields
$$
Q=A\|w_a\|^2+C\langle w_a,w_b\rangle+B\|w_b\|^2,
$$
with
$$
w_a=x_1-x_0+\frac2s g_0,\quad
w_b=g_1-\frac{2\mu L}{s}x_1+\frac{d^2}{s^2}g_0,
\quad A=\frac{\mu L(L+3\mu)}{2s^2},\ B=\frac1{2d},\ C=\frac\mu s.
$$
Indeed, coefficient comparison gives this identity, and
$$
AB-\frac{C^2}{4}=\frac{\mu}{4d}>0.
$$
Thus $Q=A\|w_a+\frac C{2A}w_b\|^2+(B-\frac{C^2}{4A})\|w_b\|^2\ge0$. Since $S\le0$, the claimed bound follows. $\square$

**Why this is a beautiful proof.** SDP-derived interpolation multipliers reduce the rate bound to a single positive quadratic form. Completing two squares certifies the exact rate and reveals why the proof is tight.

### Proof 25 — Proximal-point bounds on residual and objective value

**Available from:** 2026-12-01

**Source.** Thomsen, Upadhyaya, Goujaud, Dieuleveut and Taylor, [*Finding Simple Proofs for First-Order Optimization*](https://arxiv.org/abs/2607.08753), Theorem 2.

**Assumptions.** Let $F$ be proper, closed and convex, with minimizer $x_\star$. Let $B\succ0$, $\|x\|_B^2=\langle Bx,x\rangle$, and let $x_k$ minimize $F(x)+\|x-x_{k-1}\|_B^2/(2\alpha_k)$ for $\alpha_k>0$. Define $g_k=B(x_{k-1}-x_k)/\alpha_k\in\partial F(x_k)$, $A_k=\sum_{i=1}^k\alpha_i$, and $\|x_0-x_\star\|_B\le\Delta_0$.

**Statement.** For every $N\ge1$,
$$
\|g_N\|_{B^{-1}}\le\frac{\Delta_0}{A_N},
\qquad F(x_N)-F_\star\le\frac{\Delta_0^2}{4A_N}.
$$

**Proof.** For $g_j\in\partial F(x_j)$ define nonnegative convexity gaps
$$
C_{i,j}=F(x_i)-F(x_j)-\langle g_j,x_i-x_j\rangle,\quad
C_{\star,j}=F_\star-F(x_j)-\langle g_j,x_\star-x_j\rangle.
$$
Use the potential
$$
V_k=\|x_k-x_\star\|_B^2+2A_k(F(x_k)-F_\star)+A_k^2\|g_k\|_{B^{-1}}^2.
$$
The identity $x_{k-1}-x_k=\alpha_kB^{-1}g_k$ gives $V_1\le\|x_0-x_\star\|_B^2$. For $k\ge1$, set $A=A_k$, $a=\alpha_{k+1}$, $h=g_{k+1}$. Expanding squared distances and using $F(x_k)-F(x_{k+1})=C_{k,k+1}+a\|h\|_{B^{-1}}^2$ gives
$$
V_k-V_{k+1}=2aC_{\star,k+1}+2AC_{k,k+1}
+A^2(\|g_k\|_{B^{-1}}^2-\|g_{k+1}\|_{B^{-1}}^2).
$$
The gradient-norm difference has no sign, but
$$
\|g_k\|_{B^{-1}}^2-\|g_{k+1}\|_{B^{-1}}^2
=\|g_k-g_{k+1}\|_{B^{-1}}^2
+\frac2a(C_{k,k+1}+C_{k+1,k}).
$$
Substitution expresses $V_k-V_{k+1}$ as a sum of nonnegative convexity gaps and a squared norm; hence $V_N\le V_1\le\Delta_0^2$. The residual bound follows from the last term of $V_N$. Also convexity and Young's inequality imply
$$
2A_N(F(x_N)-F_\star)
\le\|x_N-x_\star\|_B^2+A_N^2\|g_N\|_{B^{-1}}^2,
$$
so $4A_N(F(x_N)-F_\star)\le V_N\le\Delta_0^2$. $\square$

**Why this is a beautiful proof.** One potential proves both a residual bound and an objective bound. The apparently unsigned change in gradient norm is converted into convexity gaps plus a square, exposing the exact mechanism behind monotonicity.

### Proof 26 — An operator estimate for accelerated proximal point

**Available from:** 2026-12-01

**Source.** Thomsen, Upadhyaya, Goujaud, Dieuleveut and Taylor, [*Finding Simple Proofs for First-Order Optimization*](https://arxiv.org/abs/2607.08753), Lemma 1.

**Assumptions.** Let $H$ be a real Hilbert space, $M:H\rightrightarrows H$ maximal monotone, and $x_\star\in\operatorname{zer}M$. For $\beta>0$, start with $x_0=y_0=y_{-1}$ and iterate
$$
x_{k+1}=(\mathrm{Id}+\beta M)^{-1}(y_k),\quad
y_{k+1}=x_{k+1}+\frac{k}{k+2}(x_{k+1}-x_k)-\frac{k}{k+2}(x_k-y_{k-1}).
$$
Put $r_k=y_{k-1}-x_k$.

**Statement.** For every $N\ge1$,
$$
\langle x_N-x_\star,y_{N-1}-x_N\rangle
\le\frac{\|y_0-x_\star\|^2}{4N}.
$$

**Proof.** Set $z=y_0-x_\star$, $d_k=x_k-x_\star$, and $A_k=\sum_{\ell=1}^k\ell r_\ell$. Induction in the update gives
$$
y_k=y_0-\frac2{k+1}A_k,\qquad
x_k=y_0-\frac2kA_{k-1}-r_k\quad(k\ge1).
$$
Define $V_k=k\langle d_k,r_k\rangle+\|kr_k-z/2\|^2$. Substitution of the explicit iterates gives
$$
V_k=\frac14\|z\|^2-F_k,\qquad
F_k=2\langle A_{k-1},r_k\rangle-k(k-1)\|r_k\|^2,
$$
and directly $V_1=\|z\|^2/4$. For $k\ge2$, the same iterate identities give
$$
k(k-1)(x_{k-1}-x_k)=k(k-1)(r_{k-1}+r_k)-2A_{k-1}.
$$
Taking the inner product with $r_{k-1}-r_k$ and using $A_{k-2}=A_{k-1}-(k-1)r_{k-1}$ yields
$$
F_k-F_{k-1}=k(k-1)\langle x_{k-1}-x_k,r_{k-1}-r_k\rangle.
$$
The resolvent relation gives $q_k=r_k/\beta\in Mx_k$. Consequently
$$
V_k-V_{k-1}
=-\beta k(k-1)\langle x_{k-1}-x_k,q_{k-1}-q_k\rangle\le0
$$
by monotonicity of $M$. Therefore $V_N\le\|z\|^2/4$. Dropping the nonnegative square in $V_N$ proves the assertion. $\square$

**Why this is a beautiful proof.** A complicated inertial recurrence hides an exact potential decrement. Once the iterates are written explicitly, monotonicity is the only property of the operator needed, and the constant $1/(4N)$ comes directly from the initial potential.

### Proof 27 — A rational minimum as a linear optimization problem over measures

**Available from:** 2026-12-01

**Source.** Castella, Pesquet and Marmin, [*Rational Optimization for Nonlinear Reconstruction with Approximate $\ell_0$ Penalization*](https://arxiv.org/abs/1808.00724), Equations (6)–(10), Section III.

**Assumptions.** Let $K\subset\mathbb R^T$ be compact and let $f$ be lower semicontinuous on $K$. Write
$$
f^\star=\inf_{x\in K}f(x),\qquad
(f^\star)_{\rm gpm}=\inf_{\mu\in\mathcal P(K)}\int_K f\,d\mu,
$$
where $\mathcal P(K)$ is the set of Borel probability measures on $K$.

**Statement.** We have $(f^\star)_{\rm gpm}=f^\star$. If, in addition, $f=p/q$ for polynomials $p,q$ with $q>0$ on $K$, then
$$
f^\star=\inf_{\nu\in\mathcal M(K)}
\left\{\int_Kp\,d\nu:\ \int_Kq\,d\nu=1\right\},
$$
where $\mathcal M(K)$ denotes finite positive Borel measures on $K$.

**Proof.** Since $f(x)\ge f^\star$ on $K$, every probability measure satisfies $\int f\,d\mu\ge f^\star$, so $(f^\star)_{\rm gpm}\ge f^\star$. Lower semicontinuity on a compact set ensures that $f$ attains its minimum at some $x^\star$. The Dirac measure $\delta_{x^\star}$ is a probability measure and satisfies $\int f\,d\delta_{x^\star}=f^\star$, proving the reverse inequality.

Now suppose $f=p/q$ with $q>0$ on $K$. Since $q$ is continuous and positive on a compact set, $1/q$ is bounded and positive. Map each probability measure $\mu$ to the finite positive measure $\nu$ defined by $d\nu=d\mu/q$. Then
$$
\int_Kp\,d\nu=\int_K\frac pq\,d\mu,\qquad
\int_Kq\,d\nu=\mu(K)=1.
$$
Conversely, from any finite positive $\nu$ satisfying $\int q\,d\nu=1$, define $d\mu=q\,d\nu$. This is a probability measure and recovers $\nu=d\mu/q$. The correspondence is bijective, and the two optimization problems have the same value. $\square$

**Why this is a beautiful proof.** A minimum is realized by a point mass, while a change of measure removes the denominator of a rational function. Together, these elementary ideas turn rational optimization into a linear optimization problem over measures.

### Proof 28 — Moment and localizing matrices are positive semidefinite

**Available from:** 2026-12-01

**Source.** Castella, Pesquet and Marmin, [*Rational Optimization for Nonlinear Reconstruction with Approximate $\ell_0$ Penalization*](https://arxiv.org/abs/1808.00724), Equations (14)–(20), Section III.

**Assumptions.** Let $\nu$ be a finite positive measure supported on the compact semialgebraic set $K=\{x:g_i(x)\ge0\}$. Define moments $y_\alpha=\int_Kx^\alpha\,d\nu$. For a polynomial $p(x)=\sum_{|\alpha|\le k}p_\alpha x^\alpha$, let $\mathbf p$ be its coefficient vector and define
$$
[M_k(y)]_{\alpha,\beta}=y_{\alpha+\beta},\qquad
[M_k^{g_i}(y)]_{\alpha,\beta}
=\sum_\gamma (g_i)_\gamma y_{\gamma+\alpha+\beta}.
$$
Assume the indices are chosen so the required moments exist.

**Statement.** For every such $p$, $M_k(y)\succeq0$ and $M_k^{g_i}(y)\succeq0$. Also, if $K=[\underline B,\overline B]^T$ is a box, its defining polynomials satisfy the Archimedean compactness condition A1.

**Proof.** Expanding the square and integrating gives
$$
\int_Kp(x)^2\,d\nu
=\sum_{\alpha,\beta}p_\alpha p_\beta y_{\alpha+\beta}
=\mathbf p^\top M_k(y)\mathbf p\ge0.
$$
Since this holds for every coefficient vector $\mathbf p$, $M_k(y)\succeq0$. Similarly, writing $g_i(x)=\sum_\gamma(g_i)_\gamma x^\gamma$,
$$
\int_Kg_i(x)p(x)^2\,d\nu
=\sum_{\alpha,\beta,\gamma}(g_i)_\gamma p_\alpha p_\beta
y_{\gamma+\alpha+\beta}
=\mathbf p^\top M_k^{g_i}(y)\mathbf p\ge0,
$$
because $g_i\ge0$ on the support. Thus each localizing matrix is positive semidefinite as well.

For the box, let $g_t(x)=(x_t-\underline B)(\overline B-x_t)$ and $u=\frac{\underline B+\overline B}{2}\mathbf1$. Completing the square gives
$$
g_t(x)=\left(\frac{\overline B-\underline B}{2}\right)^2-(x_t-u_t)^2,
\qquad
\sum_{t=1}^Tg_t(x)
=T\left(\frac{\overline B-\underline B}{2}\right)^2-\|x-u\|^2.
$$
The constant $0$ and each constant polynomial $1$ are sums of squares. Hence the set where $0+\sum_t1\cdot g_t(x)\ge0$ is the closed ball centered at $u$ with radius $\sqrt T(\overline B-\underline B)/2$, which is compact. This verifies A1. $\square$

**Why this is a beautiful proof.** Positivity of a measure becomes a semidefinite constraint through the identity $\int p^2\,d\nu=\mathbf p^\top M_k(y)\mathbf p$. For a box, the required compactness certificate is just a sum of completed squares.

### Proof 29 — A change of measure for a rare hitting event

**Available from:** 2026-12-02

**Source.** V. Bansaye, N. Belmabrouk, X. Erny and S. Girel, [*Invasion dynamics with vanishing fitness for a quasi-critical birth-death process*](https://arxiv.org/abs/2609.15269), Proposition 3.1 and Lemma 3.2.

**Assumptions.** Let $N$ be a birth-death chain with rates $\lambda(n)=nb(n/K)$ and $\mu(n)=nd(n/K)$. Set $e=b-d$, $L=\sqrt K\in\mathbb N$, and start from $y\in\{1,\ldots,L-1\}$. Stop at $T=T_0\wedge T_L$, the first hit of $0$ or $L$. Assume the article's hypotheses ensure $e\ge0$ on $[0,L/K]$.

**Statement.** The stopped process
$$M_{t\wedge T}=\frac{N_{t\wedge T}}y\exp\!\left(-\int_0^{t\wedge T}e(N_s/K)\,ds\right)$$
is a bounded martingale. Under the measure with density $M_{t\wedge T}$, the interior birth and death rates become $b(n/K)(n+1)$ and $d(n/K)(n-1)$. If $S$ is the hit of $L$ under this new law, then
$$\mathbb P_y(T_L<T_0)=\frac yL\,\mathbb E^Q_y\!\left[\exp\!\left(\int_0^S e(Y_s/K)\,ds\right)\right].$$

**Proof.** The generator applied to $n$ gives $\mathcal A n=n e(n/K)$. Multiplication by $\exp(-\int_0^t e(N_s/K)\,ds)$ cancels this drift, so $M$ is a local martingale. Before $T$, $N\le L$ and the exponential is at most one; hence the stopped local martingale is bounded and is a true martingale.

For a test function $f$, applying the generator to $nf(n)$ and subtracting the killing term $e(n/K)nf(n)$ gives
$$\mathcal A^h f(n)=b(n/K)(n+1)[f(n+1)-f(n)]
+d(n/K)(n-1)[f(n-1)-f(n)].$$
This identifies the rates under $Q$. At $T$, the density is zero on $\{T_0<T_L\}$ and equals $(L/y)\exp(-\int_0^S e(Y_s/K)\,ds)$ on the event of hitting $L$. Changing measure on that event gives the identity. $\square$

**Why this is a beautiful proof.** The function $n$ is harmonic for the killed dynamics after a simple exponential correction. Its Doob transform makes hitting the upper boundary certain, while the rare-event probability becomes the transparent factor $y/L$ times an exponential expectation.

### Proof 30 — Tracking a birth-death process by its deterministic trajectory

**Available from:** 2026-12-02

**Source.** Bansaye, Belmabrouk, Erny and Girel, [*Invasion dynamics with vanishing fitness for a quasi-critical birth-death process*](https://arxiv.org/abs/2609.15269), Proposition 3.8.

**Assumptions and notation.** Let $X=N^K/K$ and let $x'=xe(x)$, with $x(0)=x_K(0)>0$. Assume $e(u)\ge au/2$ for $u\le v$, and that $e$ is $\kappa$-Lipschitz on $[0,(1+\varepsilon)v]$. Set $v_K\le v$, $\tau=\inf\{t:x(t)=v_K\}$ and $\theta=\inf\{t:X_t/x(t)>1+\varepsilon\}$. Let $b+d\le C$ on this interval.

**Statement.** For $\eta,\varepsilon>0$,
$$\mathbb P\!\left(\sup_{t\le\tau\wedge\theta}\left|\frac{X_t}{x(t)}-1\right|>\eta\right)
\le C_{\eta,v,\varepsilon}K^{-1/2}\frac1{x_K(0)}
\left(\frac{v_K}{x_K(0)}\right)^\gamma,\qquad
\gamma=\frac{2\kappa(1+\varepsilon)}a.$$
The power $\gamma$ is the direct bound from these assumptions; the source's sharper exponent $1+\varepsilon$ requires a near-sharp choice of local constants.

**Proof.** Put $Z_t=X_t/x(t)$. Compensating the jumps gives
$$Z_t=1+\int_0^t Z_s[e(X_s)-e(x_s)]\,ds+M_t,$$
where, up to $\tau\wedge\theta$,
$$\langle M\rangle_t\le\frac{C'}K\int_0^\tau\frac{ds}{x(s)}.$$
The stopping rule gives $Z\le1+\varepsilon$, so the Lipschitz property and Grönwall imply
$$\sup_{t\le\tau\wedge\theta}|Z_t-1|
\le e^{\kappa(1+\varepsilon)\int_0^\tau x(s)\,ds}
\sup_{t\le\tau\wedge\theta}|M_t|.$$
Doob's inequality bounds the expectation of the martingale supremum by $C K^{-1/2}(\int_0^\tau ds/x(s))^{1/2}$. From $x'=xe(x)\ge(a/2)x^2$,
$$\int_0^\tau x(s)\,ds\le\frac2a\log\frac{v_K}{x_K(0)},\qquad
\int_0^\tau\frac{ds}{x(s)}\le\frac{2}{a\,x_K(0)^2}.$$
Markov's inequality now yields the stated bound. $\square$

**Why this is a beautiful proof.** The random-to-deterministic comparison needs only compensation, Grönwall and Doob. The exponential Grönwall factor becomes a power of the ratio of scales, making the error estimate explicit.

### Proof 31 — Symmetry and drift identity for the diffusion matrix

**Available from:** 2026-12-02

**Source.** T. Bodineau and P. Le Bris, [*Linear Landau equation as a limit of a tagged particle in mean field interaction with a free gas*](https://arxiv.org/abs/2602.16440), Lemma 2.6(ii)–(iv), Appendix A.2.

**Assumptions.** Let $d\ge3$, let $\Phi\in C_c^3(\mathbb R^d)$ be even, and let $\gamma$ be the standard Gaussian. Define
$$D(V)=\int dx\,dv\,\gamma(v+V)\int_{-\infty}^0\nabla\Phi(x)\otimes\nabla\Phi(x+sv)\,ds.$$
Define $\Lambda$ by the corresponding double integral involving $\operatorname{Hess}\Phi(x)$ and $\nabla\Phi(x+sv)$, as in the article. Assume the integrals and integrations by parts below are justified (the article's integrability estimates are admitted).

**Statement.** $D(V)$ is symmetric positive semidefinite and
$$\Lambda_i(V)=\sum_j\partial_jD_{ij}(V),\qquad \Lambda(V)=-D(V)V.$$

**Proof.** Evenness of $\Phi$ and the substitution $(x,s)\mapsto(-x,-s)$ let us symmetrize the time integral:
$$D(V)=\frac12\int dv\,\gamma(v+V)|v|\int_{v^\perp}
\left(\int_{\mathbb R}\nabla\Phi(x'+uv)\,du\right)^{\otimes2}dx'.$$
Each integrand is $w\otimes w$, proving symmetry and positivity.

Differentiate under the integral. Since $\partial_k\gamma(v+V)=-(v_k+V_k)\gamma(v+V)$, integration by parts in $v$ and then in $s$ gives the double-integral expression for $\partial_kD_{ij}$. Changing $x$ to $-(x+uv)$ and using the parity of $\Phi$ identifies its divergence with the defining expression for $\Lambda$. For the second identity, use the symmetric full-line expression for $D$ and sum $\partial_jD_{ij}$. The term containing $v_j$ is
$$\int_{\mathbb R}v\cdot\nabla\Phi(x+sv)\,ds
=\int_{\mathbb R}\frac{d}{ds}\Phi(x+sv)\,ds=0,$$
by compact support. The remaining term is $-\sum_jV_jD_{ij}$, as claimed. $\square$

**Why this is a beautiful proof.** Symmetry turns the diffusion matrix into an integral of squares. A directional derivative along a line then removes the velocity contribution and leaves the simple drift identity $\Lambda=-DV$.

### Proof 32 — A second-order Grönwall estimate on a growing time scale

**Available from:** 2026-12-02

**Source.** Bodineau and Le Bris, [*Linear Landau equation as a limit of a tagged particle in mean field interaction with a free gas*](https://arxiv.org/abs/2602.16440), Lemma A.5, estimate (A.24).

**Assumptions.** Let $x:\mathbb R_+\to\mathbb R^d$ be $C^2$ and satisfy $x''(t)=a(t)x(t)+b(t)$, with $\|a(t)\|\le C_A N^{-a}$ for $C_A,a>0$. Put $M_t=\sup_{0\le s\le t}|b(s)|$.

**Statement.** There is $c=c(C_A)$ such that, for $0\le t\le N^{a/2}$,
$$|x(t)|+t|x'(t)|\le c\,t^2M_t+c\bigl(|x(0)|^2+t^2|x'(0)|^2\bigr)^{1/2}.$$

**Proof.** Fix $t>0$ and rescale time by writing $y(r)=x(tr)$ for $0\le r\le1$. Then
$$y''(r)=t^2a(tr)y(r)+t^2b(tr),\qquad
\|t^2a(tr)\|\le C_A,$$
because $t\le N^{a/2}$. The first-order system for $(y,y')$ therefore has a coefficient matrix bounded by a constant depending only on $C_A$. Its integral equation and Grönwall give
$$\sup_{0\le r\le1}(|y(r)|+|y'(r)|)
\le c(C_A)\bigl(|y(0)|+|y'(0)|+t^2M_t\bigr).$$
Since $y(0)=x(0)$, $y'(0)=tx'(0)$, and $y'(1)=tx'(t)$, this is the desired estimate after combining the two initial terms with the Euclidean norm. The case $t=0$ follows directly. $\square$

**Why this is a beautiful proof.** Rescaling the interval $[0,t]$ to $[0,1]$ makes the small coefficient $N^{-a}$ appear only as $t^2N^{-a}\le1$. A standard first-order Grönwall estimate then gives the sharp time factors without a time-dependent energy trick.

### Proof 33 — Cantelli's inequality gives a lower confidence bound

**Available from:** 2026-12-02

**Source.** A. Cherkaoui, C. Halconruy and E. Petetin, [*When to Transfer: Adaptive Source Selection for Positive Transfer in Linear Models*](https://arxiv.org/abs/2510.16986), Property 5.3, Appendix 14.

**Statement.** Let $Y$ have finite mean $m=\Delta^\star+b$ and variance $v>0$. For $\delta\in(0,1)$, with probability at least $1-\delta$,
$$\Delta^\star\ge Y-b-\sqrt{v\frac{1-\delta}{\delta}}.$$

**Proof.** For any $t>0$ and $u\ge0$, on $\{Y-m\ge t\}$ one has $Y-m+u\ge t+u$. Hence
$$\mathbb P(Y-m\ge t)\le\frac{v+u^2}{(t+u)^2}.$$
Choosing $u=v/t$ gives Cantelli's bound $v/(v+t^2)$. Take $t=\sqrt{v(1-\delta)/\delta}$, for which this ratio is $\delta$. Except on an event of probability at most $\delta$, $Y<m+t$, and therefore $\Delta^\star=m-b>Y-b-t$. This implies the asserted weak inequality. $\square$

**Why this is a beautiful proof.** Optimizing a single shift parameter improves the two-sided Chebyshev bound to the exact one-sided threshold needed for a confidence bound, without assuming any particular distribution for the estimator.

### Proof 34 — The variance of a Gaussian quadratic estimator

**Available from:** 2026-12-02

**Source.** Cherkaoui, Halconruy and Petetin, [*When to Transfer: Adaptive Source Selection for Positive Transfer in Linear Models*](https://arxiv.org/abs/2510.16986), Property 5.1, Appendix 13.

**Assumptions.** Let $z\sim\mathcal N(\mu,\Sigma)$, with $\Sigma$ allowed to be singular, and let $D$ be symmetric. For a deterministic $c$, set $Y=z^\top Dz+c$.

**Statement.**
$$\operatorname{Var}(Y)=2\operatorname{Tr}((D\Sigma)^2)+4\mu^\top D\Sigma D\mu.$$

**Proof.** Write $z=\mu+\Sigma^{1/2}g$, where $g\sim\mathcal N(0,I)$, and put $A=\Sigma^{1/2}D\Sigma^{1/2}$. Then
$$Y=\text{constant}+2\mu^\top D\Sigma^{1/2}g+g^\top Ag.$$
The linear term has variance $4\mu^\top D\Sigma D\mu$. Diagonalizing the symmetric matrix $A$ shows that the quadratic term has variance $2\operatorname{Tr}(A^2)=2\operatorname{Tr}((D\Sigma)^2)$. Their covariance is zero because centered Gaussian third moments vanish. No inverse of $\Sigma$ is used, so singular covariance is covered. $\square$

**Why this is a beautiful proof.** Centering the Gaussian vector separates signal and noise contributions. Diagonalization reduces the remaining calculation to the variance of independent squared standard normals.

### Proof 35 — A geometric contraction with a mixture update

**Available from:** 2026-12-02

**Source.** A. Cherradi, R. Janati El Idrissi, A. Durmus, E. Le Corff, G. Petetin and A. Stoehr, [*Entropic Mirror Monte Carlo*](https://arxiv.org/abs/2602.03165), Proposition 1.

**Assumptions.** Let $\pi$ be the target, $\mu$ equivalent to $\pi$, and $f=d\pi/d\mu$ bounded. For $0<\varepsilon\le1$, let $F_e(\mu)\propto f^\varepsilon\mu$ and $F_K(\mu)\propto f^\varepsilon\mu K_\pi$, where $K_\pi$ leaves $\pi$ invariant. Define $Z_1=\int f^\varepsilon d\mu$ and $Z_2=\int f^\varepsilon d(\mu K_\pi)$.

**Statement.** A weight $\lambda\in(0,1]$ can be chosen so that $\mu'=\lambda F_e(\mu)+(1-\lambda)F_K(\mu)$ satisfies
$$\mathrm{KL}(\pi\|\mu')\le(1-\varepsilon)\mathrm{KL}(\pi\|\mu).$$

**Proof.** Convexity of relative entropy and the density formula give
$$\mathrm{KL}(\pi\|F_e(\mu))
=(1-\varepsilon)\mathrm{KL}(\pi\|\mu)+\log Z_1.$$
Data processing and $\pi K_\pi=\pi$ similarly give
$$\mathrm{KL}(\pi\|F_K(\mu))
\le(1-\varepsilon)\mathrm{KL}(\pi\|\mu)+\log Z_2.$$
Thus it suffices to arrange $\lambda\log Z_1+(1-\lambda)\log Z_2\le0$. Jensen gives $\log Z_1\le0$. If $\log Z_2\le0$, any positive $\lambda$ works. Otherwise set
$$\lambda=\frac{\log Z_2}{\log Z_2-\log Z_1}\in(0,1].$$
This cancels the positive normalization term, proving the contraction. Iterating the step gives the geometric rate. $\square$

**Why this is a beautiful proof.** The kernel update may introduce a positive normalization term, but the mirror update supplies a nonpositive one. Choosing their mixture weight to cancel these terms preserves the full geometric contraction.

### Proof 36 — Contraction to the invariant law of an approximate kernel

**Available from:** 2026-12-02

**Source.** Cherradi, Janati El Idrissi, Durmus, Le Corff, Petetin and Stoehr, [*Entropic Mirror Monte Carlo*](https://arxiv.org/abs/2602.03165), Theorem 2 and Proposition 3.

**Assumptions and admitted result.** Let $R_\gamma$ be the ULA kernel, with invariant law $\pi_\gamma$. Under the paper's log-Sobolev, smoothness and Lyapunov assumptions, admit
$$\mathrm{KL}(\pi_\gamma\|\pi)\le4\gamma dL^2C_{LS}.$$
Use the mirror/kernel mixture of the preceding proof, with its weights defined using the target $\pi$.

**Statement.** For the iterates $\mu_t^R$ and $0<\varepsilon\le1$,
$$\mathrm{KL}(\pi_\gamma\|\mu_t^R)
\le(1-\varepsilon)^t\mathrm{KL}(\pi_\gamma\|\mu_0^R)
+\mathrm{KL}(\pi_\gamma\|\pi).$$
Consequently, Pinsker and the triangle inequality give convergence in total variation to $\pi$ up to an $O(\sqrt{\gamma dL^2C_{LS}})$ bias.

**Proof.** Measure the iterates relative to $\pi_\gamma$, not $\pi$. Convexity of $\mathrm{KL}(\pi_\gamma\|\cdot)$ and the same cancellation of normalization terms as above reduce the update to its two component divergences. For the mirror component, the log-density identity gives
$$\int\log f\,d\pi_\gamma
=\mathrm{KL}(\pi_\gamma\|\mu)-\mathrm{KL}(\pi_\gamma\|\pi),$$
so its bound is $(1-\varepsilon)\mathrm{KL}(\pi_\gamma\|\mu)+\varepsilon\mathrm{KL}(\pi_\gamma\|\pi)$. For the kernel component, data processing with $\pi_\gamma R_\gamma=\pi_\gamma$ gives the same bound. Therefore
$$\mathrm{KL}(\pi_\gamma\|\mu_{t+1}^R)
\le(1-\varepsilon)\mathrm{KL}(\pi_\gamma\|\mu_t^R)
+\varepsilon\mathrm{KL}(\pi_\gamma\|\pi).$$
Iteration sums the bias with a geometric series. Pinsker then bounds the distance to $\pi_\gamma$, and a second application bounds the distance between $\pi_\gamma$ and $\pi$. $\square$

**Why this is a beautiful proof.** Changing the reference law to the kernel's own invariant distribution restores the exact contraction argument. The discretization error enters once as a bias and remains bounded under iteration.

### Proof 37 — Stratified descent from projected gradients

**Available from:** 2026-12-02

**Source.** A. Chzhen and M. Schechtman, [*On convergence rates of subgradient descent on semialgebraic functions*](https://arxiv.org/abs/2604.17060), Lemma 3.2.

**Assumptions.** Let $f$ be $G$-Lipschitz on a compact set with a smooth stratification. On a tubular neighborhood of a stratum $X$, assume the projection $\pi_X$ is smooth, its Jacobian has tangential eigenvalues between $\underline\lambda$ and $\bar\lambda$, and the tangent spaces and projected subgradients satisfy the paper's regularity bounds. Let $x^+=x-\gamma v$, $v\in\partial f(x)$, and assume the segment remains in the neighborhood with $\gamma$ satisfying the lemma's step-size bounds.

**Statement.** For $g_X=f\circ\pi_X$, the projected objective decreases up to a squared distance-to-stratum error:
$$g_X(x^+)-g_X(x)\le-\gamma A_1\|\nabla g_X(x)\|^2
+\gamma A_2\left(\frac{\operatorname{dist}(x,X)}
{\operatorname{dist}(x,X_{\dim X-1})}\right)^2,$$
with constants depending on the stated geometric bounds.

**Proof.** Along $c_t=x+t(x^+-x)$, the projected curve has velocity
$$\dot{\pi_X(c_t)}=-\gamma\,D\pi_X(c_t)P_{\pi_X(c_t)}v.$$
The eigenvalue bounds make its tangential component a descent direction. The regularity assumptions bound the difference between the projected subgradient and the stratum gradient by a term proportional to the distance from $x$ to $X$, divided by the distance to the lower-dimensional skeleton. The step-size restriction keeps that denominator comparable along the segment. Apply the chain rule, use Young's inequality to absorb the gradient-error cross term into the negative quadratic term, and use the Jacobian bounds to compare the stratum gradient with $\nabla g_X(x)$. The remaining term is the displayed squared distance ratio. $\square$

**Caveat.** The source extraction obscures part of the derivation of the exact constants. The argument and error structure are recorded here; the constants should be checked against the original paper before using them quantitatively.

**Why this is a beautiful proof.** Stratification turns a nonsmooth step into an approximate smooth descent on a single stratum. Geometry controls the tangential error, and Young's inequality isolates the precise penalty for being off the stratum.

### Proof 38 — Counting the cost of stratum switches

**Available from:** 2026-12-02

**Source.** Chzhen and Schechtman, [*On convergence rates of subgradient descent on semialgebraic functions*](https://arxiv.org/abs/2604.17060), Lemmas 3.10 and 3.4(4), and Theorem 3.

**Assumptions.** Use the nested inner and outer neighborhoods of the article, a bounded subgradient norm $\|v_k\|\le G$, and a valid stratum selection whose between-switch conditions guarantee that the iterate leaves the outer neighborhood before the next switch of the same type.

**Statement.** The total switching cost in the descent sum is bounded by
$$C\,|\mathcal X|G^2K\gamma^{1+\beta-\alpha},$$
where $\mathcal X$ is the finite stratification and $\alpha<\beta$ are the neighborhood exponents.

**Proof.** A switch from one stratum to another costs at most a constant times $G$ times the distance to the lower-dimensional stratum. At a switch of rank $r$, the inner-neighborhood condition makes this distance $O(\gamma^{(r+1)\beta})$. Between consecutive switches of the same type, the iterate must cross from the inner to the outer neighborhood; their separation is at least a constant times $\gamma^{\alpha+r\beta}$. Since each step moves by at most $G\gamma$, at most $O(GK\gamma^{1-\alpha-r\beta})$ such switches can occur. Multiplying the per-switch cost by this count cancels the rank-dependent factor:
$$\gamma^{(r+1)\beta}\gamma^{1-\alpha-r\beta}
=\gamma^{1+\beta-\alpha}.$$
Sum over ranks and strata, then insert this bound into the descent inequality. $\square$

**Why this is a beautiful proof.** Each switch is cheap but can happen often. The inner/outer buffer controls their number, and the rank-dependent scales cancel exactly in the total cost.

### Proof 39 — A minimax regret lower bound by indistinguishable histories

**Available from:** 2026-12-02

**Source.** J. Reboul, A. Croissant and C. Halconruy, [*Confessions of a Masked MDP*](https://arxiv.org/abs/2610.28360), Theorem 2.1.

**Assumptions.** Let $N=d-1\ge2$ and consider the paper's two-state, horizon-$H$ linear MDP, with $N$ candidate actions at the initial state. For each hidden index $J\in[N]$, exactly action $J$ is valid there; every failed action gives the same observation, independent of $J$, and incurs regret $H$.

**Statement.** For every algorithm,
$$\sup_{u^\star\in C_0}\mathbb E_{u^\star}R(T)
\ge\frac H4\min\{T,d-1\}.$$

**Proof.** Choose $J$ uniformly from $[N]$ and fix the algorithm's internal randomness. Consider the counterfactual action sequence $k_1,k_2,\ldots$ obtained if every trial fails. It is independent of $J$, because all failures look identical. If $J$ is not among the first $t$ proposed actions, then the actual history agrees with this counterfactual through episode $t$, and that episode also fails. Thus for $t\le N$,
$$\mathbb E[\text{regret}_t]\ge H\,\mathbb P(J\notin\{k_1,\ldots,k_t\})
\ge H\frac{N-t}{N}.$$
Summing to $m=\min\{T,N\}$ gives
$$\mathbb E R(T)\ge H\frac{m(2N-m-1)}{2N}
\ge\frac{Hm}{4},$$
using $m\le N$ and $N\ge2$. The supremum over parameters is at least this average over $J$. $\square$

**Why this is a beautiful proof.** One counterfactual history captures every algorithm's behavior until it succeeds. The lower bound is then just a count of how many hidden actions can have been ruled out.

### Proof 40 — Exploration regret paid for by dimension reduction

**Available from:** 2026-12-02

**Source.** Reboul, Croissant and Halconruy, [*Confessions of a Masked MDP*](https://arxiv.org/abs/2610.28360), Proposition 3.2.

**Assumptions and notation.** Let $V_t$ be the version space before episode $t$, and let $\Psi_t$ be the dimension of the unresolved feature subspace defined in the article. The nonnegative price $\mathring\lambda_t$ is the auxiliary MDP's cost for reaching an informative state. Admit the paper's auxiliary-planning construction and its measurability assumptions.

**Statement.**
$$\mathbb E_{u^\star}R(T)\le
\mathbb E_{u^\star}\sum_{t=1}^T\mathring\lambda_t(\Psi_t-\Psi_{t+1}).$$

**Proof.** By the definition of the equilibrium price, the conditional regret of episode $t$ is at most $\mathring\lambda_t$ times the probability of reaching an informative state. Reaching such a state reveals a feature whose value is constant on the updated version space $V_{t+1}$ but was not constant on $V_t$. Its component in the unresolved feature span therefore adds at least one new direction to the resolved subspace. Hence
$$\mathbf1\{\text{informative state reached}\}\le\Psi_t-\Psi_{t+1}.$$
Since $V_{t+1}\subseteq V_t$, the potential is nonincreasing. Taking conditional expectations, multiplying by the measurable price and summing proves the claim by the tower property. $\square$

**Why this is a beautiful proof.** The price converts the cost of exploration into a cost per newly resolved direction. A simple dimension potential telescopes, replacing a worst-case horizon factor by an instance-dependent information measure.

### Proof 41 — The kernel equation for reflected Brownian motion

**Available from:** 2026-12-02

**Source.** S. Franceschi, [*How to Study Reflected Brownian Motion in a Quadrant via Kernel Functional Equations?*](https://arxiv.org/abs/2606.06187), Proposition 6.2, using the basic adjoint relationship in Proposition 4.2.

**Assumptions.** Let $\pi$ be the invariant law in the quadrant, with boundary measures $\pi_1,\pi_2$. Admit the basic adjoint relationship
$$\int Gf\,d\pi+\sum_{i=1}^2\int R_i\cdot\nabla f\,d\pi_i=0,$$
where $G=\tfrac12\Delta+\rho\partial_{12}+\mu\cdot\nabla$. Define $\hat\pi(x,y)=\int e^{xz_1+yz_2}\pi(dz)$ and the one-dimensional boundary transforms $\hat\pi_1(y),\hat\pi_2(x)$.

**Statement.** For $\Re x,\Re y<0$,
$$-K(x,y)\hat\pi(x,y)=k_1(x,y)\hat\pi_1(y)+k_2(x,y)\hat\pi_2(x),$$
where $K=\tfrac12(x^2+y^2+2\rho xy)+\mu_1x+\mu_2y$, $k_1=x+r_1y$, and $k_2=r_2x+y$.

**Proof.** Test the adjoint relationship with $f(z)=e^{xz_1+yz_2}$. Negative real parts ensure $f$ and its first two derivatives are bounded. Since exponentials are eigenfunctions of the constant-coefficient differential operator, $Gf=K(x,y)f$. On the boundary supporting $\pi_1$, $z_1=0$, so $R_1\cdot\nabla f=(x+r_1y)e^{yz_2}=k_1\ e^{yz_2}$. Similarly, the second boundary term is $k_2\hat\pi_2(x)$. Substitution into the adjoint relationship yields the equation. For complex parameters, apply the identity to real and imaginary parts. $\square$

**Why this is a beautiful proof.** An exponential test function diagonalizes the generator, while each boundary measure removes one coordinate. The reflected diffusion's stationary balance becomes an algebraic kernel equation.

### Proof 42 — Kernel involutions produce a difference equation

**Available from:** 2026-12-02

**Source.** Franceschi, [*How to Study Reflected Brownian Motion in a Quadrant via Kernel Functional Equations?*](https://arxiv.org/abs/2606.06187), Proposition 7.2.

**Assumptions.** Assume the kernel curve $K(x,y)=0$ has the paper's uniformization $(x(s),y(s))$, with $s=e^{i\omega}$ and $\beta=\arccos(-\rho)$. Admit the analytic continuation and overlap properties of the boundary transforms used in the article.

**Statement.** If $\pi_1(\omega)=\hat\pi_1(y(e^{i\omega}))$, then
$$\pi_1(\omega+2\beta)=
\frac{k_1(\omega)k_2(\zeta\omega)}
{k_2(\omega)k_1(\zeta\omega)}\,\pi_1(\omega),$$
where $\zeta\omega=-\omega+2\pi$ and the $k_i$ are evaluated on the kernel curve.

**Proof.** For fixed $x$, the two roots in $y$ of $K(x,y)=0$ are exchanged by the involution $\zeta(x,y)=(x,-2(\rho x+\mu_2)-y)$. The second root exchange is $\eta(x,y)=(-2(\rho y+\mu_1)-x,y)$. Under the uniformization, $\zeta(s)=1/s$ and $\eta(s)=e^{2i\beta}/s$; thus $\eta\zeta$ translates $\omega$ by $2\beta$.

On the kernel curve, the kernel equation from the preceding proof reduces to $k_1\pi_1+k_2\pi_2=0$. Apply it at $\omega$ and at $\zeta\omega$. Since $\pi_2$ depends only on $x$, it is invariant under $\zeta$; eliminate $\pi_2$ to obtain
$$\pi_1(\zeta\omega)=
\frac{k_1(\omega)k_2(\zeta\omega)}
{k_2(\omega)k_1(\zeta\omega)}\pi_1(\omega).$$
Finally $\pi_1$ is invariant under $\eta$, so $\pi_1(\eta\zeta\omega)=\pi_1(\zeta\omega)$, giving the stated translation relation wherever the transforms are defined. The admitted continuation extends it to the article's domains. $\square$

**Why this is a beautiful proof.** Two root-swapping symmetries of a quadratic curve compose to a translation. Eliminating one boundary transform turns a two-variable stationary equation into a one-variable difference equation.

### Proof 43 — Majorization by the meet and an extreme point

**Available from:** 2026-12-02

**Source.** A. Stévins, M. G. Jabbour, S. Deside and N. J. Cerf, [*Majorization precursors to supermodularity and subadditivity on the majorization lattice*](https://arxiv.org/abs/2605.30331), Theorem 2.

**Assumptions.** Let $p,q$ be decreasing probability vectors of length $d$. Write $S_k(x)$ for the sum of the $k$ largest coordinates, and let $p\wedge q$ be their meet, so $S_k(p\wedge q)=\min(S_k(p),S_k(q))$.

**Statement.**
$$p\oplus q\prec(p\wedge q)\oplus e,\qquad e=(1,0,\ldots,0).$$

**Proof.** Put $A=p\oplus q$ and $C=(p\wedge q)\oplus e$. The sum of the $k$ largest coordinates of a concatenation is
$$S_k(A)=\max_l\{S_l(p)+S_{k-l}(q)\}.$$
For every admissible $l$, let $a=S_l(p)$ and $b=S_{k-l}(q)$. If $l=0$ or $l=k$, one summand is zero and $a+b\le1$. Otherwise $l,k-l\le k-1$, so
$$a+b\le1+S_{k-1}(p),\qquad
a+b\le1+S_{k-1}(q).$$
Taking the smaller upper bound gives
$$a+b\le1+\min\{S_{k-1}(p),S_{k-1}(q)\}=S_k(C).$$
Maximize over $l$; the total sums agree, proving the majorization relation. $\square$

**Why this is a beautiful proof.** A potentially long case analysis collapses to the fact that each partial sum is at most one. The extreme vector $e$ supplies exactly the extra unit needed to control the concatenation.

### Proof 44 — The meet and join are more spread out than the original pair

**Available from:** 2026-12-02

**Source.** Stévins, Jabbour, Deside and Cerf, [*Majorization precursors to supermodularity and subadditivity on the majorization lattice*](https://arxiv.org/abs/2605.30331), Theorem 1.

**Assumptions and admitted fact.** Let $p,q$ be decreasing probability vectors. Write $m=p\wedge q$, $j=p\vee q$, and define
$$\beta_i=\max(S_i(p),S_i(q))-\max(S_{i-1}(p),S_{i-1}(q)).$$
Admit the cited relation $j\prec\beta^\downarrow$ and the fact that majorization is preserved under concatenation.

**Statement.**
$$(p\wedge q)\oplus(p\vee q)\prec p\oplus q.$$

**Proof.** First compare $m\oplus\beta$ with $p\oplus q$. The increment formulas for the meet and $\beta$ give
$$m_i+\beta_i=p_i+q_i.$$
Also, each of $m_i$ and $\beta_i$ lies between $\min(p_i,q_i)$ and $\max(p_i,q_i)$. Thus the pair $(m_i,\beta_i)$ is obtained from $(p_i,q_i)$ by a two-coordinate doubly stochastic averaging. Applying these pairwise transformations and concatenating gives $m\oplus\beta\prec p\oplus q$.

Next, $j\prec\beta^\downarrow$. For each $k$, the partial-sum formula for a concatenation yields
$$S_k(m\oplus j)=\max_l\{S_l(j)+S_{k-l}(m)\}
\le\max_l\{S_l(\beta^\downarrow)+S_{k-l}(m)\}
=S_k(m\oplus\beta).$$
Hence $m\oplus j\prec m\oplus\beta$. Transitivity proves the result. $\square$

**Why this is a beautiful proof.** The majorization comparison factors into two transparent steps: local averaging of each coordinate pair, followed by monotonicity of partial sums under concatenation.

### Proof 45 — Meromorphic continuation and a difference equation from kernel involutions

**Available from:** 2026-12-03

**Source.** T. Dreyfus, J. Flin and S. Franceschi, [*Degenerate systems of three Brownian particles with asymmetric collisions: invariant measure of gaps*](https://arxiv.org/abs/2510.01807), Theorem 21 (Section 2.2, pp. 16–17), using Lemmas 12, 15, 19 and 20 and Propositions 16 and 18.

**Assumptions.** Assume (h1)–(h5): $\sigma_1=\sigma_2=1$, $\mu_1+\mu_2=1$, $\mu_1,\mu_2>0$, and $r_1,r_2\ne-1$. Use the uniformization
$$
x(s)=2s(s+\mu_2),\qquad y(s)=2s(s-\mu_1),
$$
and involutions $\zeta s=-s-\mu_2$ and $\eta s=-s+\mu_1$. They satisfy $x\circ\zeta=x$, $y\circ\eta=y$, and $\eta\circ\zeta(s)=s+1$. Set $\varphi_1(s)=\phi_1(y(s))$ and $\varphi_2(s)=\phi_2(x(s))$, defined on $\Delta_y=\{\operatorname{Re}y(s)<0\}$ and $\Delta_x=\{\operatorname{Re}x(s)<0\}$. On the kernel curve $K=0$, assume the functional equation
$$
k_1(s)\varphi_1(s)+k_2(s)\varphi_2(s)=0,
\qquad k_i(s)=2(1+r_i)s(s-s_i),
$$
where $s_i$ is the nonzero root of the corresponding kernel coefficient, as in the cited paper.

**Statement.** The function $\varphi_1$ extends meromorphically to $\mathbb C$ and satisfies
$$
\varphi_1(s+1)=G(s)\varphi_1(s),\qquad
G(s)=\frac{k_1(s)k_2(\zeta s)}{k_2(s)k_1(\zeta s)}
=\frac{(s-s_1)(s+s_2+\mu_2)}
{(s-s_2)(s+s_1+\mu_2)}.
$$

**Proof.**

*Step 1: the domains.* Write $s=a+ib$, $s_-=-\mu_2/2$ and $s_+=\mu_1/2$. Then
$$
\operatorname{Re}x(s)=2a^2-4as_--2b^2
=2(a-f^+(b))(a-f^-(b)),\qquad
f^\pm(b)=s_-\pm\sqrt{s_-^2+b^2},
$$
and
$$
\operatorname{Re}y(s)=2a^2-4as_+-2b^2
=2(a-g^+(b))(a-g^-(b)),\qquad
g^\pm(b)=s_+\pm\sqrt{s_+^2+b^2}.
$$
Thus $\Delta_x$ and $\Delta_y$ lie between the respective pairs of branches.

*Step 2: the invariances.* The domain $\Delta_y$ is stable under $\eta$, since $y\circ\eta=y$. Hence $\varphi_1(\eta s)=\varphi_1(s)$ on $\Delta_y$. Likewise, $\varphi_2(\zeta s)=\varphi_2(s)$ on $\Delta_x$.

*Step 3: continuation to $\Delta=\Delta_x\cup\Delta_y\cup\{0\}$.* The open set $\delta=\Delta_x\cap\Delta_y$ is nonempty: for $b\ne0$, both intervals $(f^-(b),f^+(b))$ and $(g^-(b),g^+(b))$ contain $0$. On $\delta$, the kernel equation gives $\varphi_1=-\frac{k_2}{k_1}\varphi_2$. The right-hand side is meromorphic on $\Delta_x$, so it continues $\varphi_1$ to $\Delta_x\cup\Delta_y$. The same argument continues $\varphi_2$.

*Step 4: the point $0$ is removable.* Finiteness of the measures makes $\phi_1$ and $\phi_2$ continuous up to $y=0$ and $x=0$. Approaching $0$ in $\Delta_y$ gives a finite limit for $\varphi_1$. Approaching through $\Delta_x$, use $\varphi_1=-\frac{k_2}{k_1}\varphi_2$; the ratio has the finite limit $\frac{(1+r_2)s_2}{(1+r_1)s_1}$. Since $\Delta$ is a neighbourhood of $0$, $\varphi_1$ is bounded there and its singularity is removable.

*Step 5: extend to $\widetilde\Delta=\Delta\cup\eta\Delta\cup\zeta\Delta$.* Define $\varphi_1(s)=\varphi_1(\eta s)$ on $\eta\Delta$. This agrees with the existing function on the overlap $\Delta\cap\eta\Delta=\Delta_y$. Similarly define $\varphi_2(s)=\varphi_2(\zeta s)$ on $\zeta\Delta$. Then extend $\varphi_1$ to $\zeta\Delta$ and $\varphi_2$ to $\eta\Delta$ using the kernel equation, as in Step 3.

*Step 6: the covering.* The domain is
$$
\widetilde\Delta=\{-g^+(b)-\mu_2<a<-f^-(b)+\mu_1\}.
$$
Since $-g^+(b)-\mu_2\le-1$ and $-f^-(b)+\mu_1\ge1$, it contains the strip $\{|\operatorname{Re}s|<1\}$ (Lemma 19). Therefore $\bigcup_{k\in\mathbb Z}(\widetilde\Delta+k)=\mathbb C$.

*Step 7: the difference equation.* Take $s$ in the open set $\widetilde\Delta\cap\zeta\widetilde\Delta\cap(\zeta\circ\eta)\widetilde\Delta$. It is nonempty because it contains $-\tfrac12$: the points $-\tfrac12$, $\zeta(-\tfrac12)=\tfrac12-\mu_2$, and $(\zeta\eta)^{-1}(-\tfrac12)=\tfrac12$ lie in the strip from Step 6 (Lemma 20). Write the kernel equation at $s$ and $\zeta s$. Using $\varphi_2(\zeta s)=\varphi_2(s)$ and $\varphi_1(\zeta s)=\varphi_1(\eta\zeta s)=\varphi_1(s+1)$, eliminate $\varphi_2(s)$ to obtain
$$
\varphi_1(s+1)=
\frac{k_1(s)k_2(\zeta s)}{k_2(s)k_1(\zeta s)}\varphi_1(s).
$$
Substituting $k_i(s)=2(1+r_i)s(s-s_i)$ gives the displayed rational expression for $G$.

*Step 8: continuation to $\mathbb C$.* The two sides of the difference equation are meromorphic on $\widetilde\Delta$ and $\widetilde\Delta-1$. These domains overlap and their union is connected, so the equation continues $\varphi_1$ to their union. Iterating in both directions and using the covering from Step 6 extends it meromorphically to $\mathbb C$. The identities persist by analytic continuation. $\square$

**Delicate points.**
- The nonempty triple intersection in Step 7 is needed to apply the kernel equation at both $s$ and $\zeta s$.
- The removable singularity at $0$ uses boundedness on a full neighbourhood, not merely along one approach.
- The translation arises from $\eta\circ\zeta(s)=s+1$; neither involution alone gives it.
- The cases $r_i=-1$ are treated separately in Appendix A of the source.

**Why this is a beautiful proof.** Two involutions of the kernel curve compose to a translation. That symmetry first extends the transform to the whole complex plane, then turns the kernel equation into a rational-coefficient difference equation.

### Proof 46 — Polynomial growth forces a periodic meromorphic function to be constant

**Available from:** 2026-12-03

**Source.** T. Dreyfus, J. Flin and S. Franceschi, [*Degenerate systems of three Brownian particles with asymmetric collisions: invariant measure of gaps*](https://arxiv.org/abs/2510.01807), Proposition 36 and Lemma 35 (Section 4.1, pp. 26–28).

**Assumptions.** Let $\mu_1,\mu_2>0$ with $\mu_1+\mu_2=1$, set $B_1=\{s\in\mathbb C:-\mu_2<\operatorname{Re}s<\mu_1\}$, and define
$$
w_1(s)=\tan\!\left(\pi\left(s+\mu_2-\tfrac12\right)\right).
$$

**Statement.** Let $I_1$ be meromorphic on $\mathbb C$, $1$-periodic, holomorphic on a neighbourhood of $B_1$, and of at most polynomial growth as $|s|\to\infty$ in $B_1$. Then $I_1$ is constant. The finite-pole extension is sketched after the proof.

**Proof.**

*Step 1: the gluing map.* The tangent maps $\{|\operatorname{Re}z|<\pi/2\}$ biholomorphically onto
$$
\mathbb C\setminus\bigl((-i\infty,-i]\cup[i,+i\infty)\bigr).
$$
Thus $w_1$ maps $B_1$ onto this slit plane, with inverse
$$
w_1^{-1}(\omega)=\tfrac12-\mu_2+\tfrac1\pi\arctan\omega.
$$
The map $w_1$ is $1$-periodic. The boundary lines $d_1=\mu_1+i\mathbb R$ and $d_2=-\mu_2+i\mathbb R=d_1-1$ map to the two sides of the slits, since $\tan(\pm\tfrac\pi2+iy)=i\coth y$.

*Step 2: define $g=I_1\circ w_1^{-1}$.* This function is holomorphic on the slit plane.

*Step 3: continue across the cuts.* Let $\omega_0$ lie on a cut, away from $\pm i$. Approaching from $\operatorname{Re}\omega<0$, the inverse tends to a point $s_0\in d_2$; from $\operatorname{Re}\omega>0$, it tends to $s_0+1\in d_1$. Periodicity gives $I_1(s_0)=I_1(s_0+1)$, so the two boundary values of $g$ agree. Morera's theorem therefore extends $g$ holomorphically across the cuts.

*Step 4: remove the endpoints.* Near $\omega=i$,
$$
w_1^{-1}(\omega)=\frac{1}{2\pi i}\ln(\omega-i)+O(1).
$$
Polynomial growth of $I_1$ implies $g(\omega)=o(|\omega-i|^{-n\alpha})$ for every $\alpha>0$, where $n$ is a growth degree. Choose $n\alpha<1$; then $(\omega-i)g(\omega)\to0$, so the singularity is removable. The same argument applies at $-i$. Thus $g$ is entire.

*Step 5: control at infinity.* As $|\omega|\to\infty$ in the slit plane, $\arctan\omega$ tends to $\pm\pi/2$ according to the side of the plane. Hence $w_1^{-1}(\omega)$ tends to $\mu_1$ or $-\mu_2$. Periodicity identifies $I_1(\mu_1)=I_1(-\mu_2)$, and holomorphy there gives $g(\omega)\to I_1(\mu_1)$. Thus $g$ is bounded.

*Step 6: apply Liouville's theorem.* The entire bounded function $g$ is constant, and $I_1=g\circ w_1$ is therefore constant. $\square$

**Finite-pole extension (separate variant; sketch, as in the source).** If instead $I_1$ has finitely many poles $p_i\in B_1$ of orders $m_i$, and may have poles at $\mu_1,-\mu_2$ of common order $m_\mu$, subtract the principal parts
$$
\sum_i\sum_{j=1}^{m_i}c_{i,j}(\omega-w_1(p_i))^{-j}
$$
from $I_1\circ w_1^{-1}$. The remainder extends to an entire function. Since $w_1^{-1}(\omega)-c\sim-1/(\pi\omega)$ at infinity near either boundary point $c$, a pole of order $m_\mu$ there gives polynomial growth of degree at most $m_\mu$. The extended Liouville theorem makes the remainder a polynomial of degree at most $m_\mu$, so $I_1=F_1(w_1)$ for a rational function $F_1$.

**Why this is a beautiful proof.** Periodicity glues the two boundaries of a fundamental strip into a single complex plane. The growth condition then removes the endpoint singularities and makes Liouville's theorem decisive.

